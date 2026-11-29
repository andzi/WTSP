#!/usr/bin/env python3
"""Capture actual websites referenced by historical WTSP site records.

This is deliberately separate from scripts/mirror_wtsp_source_corpus.py, which
archives the original WTSP/eWTSP source corpus and linked resources.
"""
import hashlib
import json
import os
import re
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit, urlunsplit
from urllib.request import Request, urlopen

QUEUE_PARTS = [
    Path("data/research-queues/homepage-capture-occurrences-part1.json"),
    Path("data/research-queues/homepage-capture-occurrences-part2.json"),
    Path("data/research-queues/homepage-capture-occurrences-part3.json"),
    Path("data/research-queues/homepage-capture-occurrences-part4.json"),
]
STATE_DIR = Path("data/site-homepage-state")
STATE_FILE = STATE_DIR / "checkpoint.json"
TARGET_INDEX_FILE = STATE_DIR / "target-index.json"
BATCH_DIR = Path("data/site-homepage-captures/batches")
BATCH_SIZE = max(1, min(int(os.getenv("WTSP_SITE_BATCH_SIZE", "10")), 25))
TIMEOUT = int(os.getenv("WTSP_SITE_TIMEOUT_SECONDS", "20"))
MAX_BYTES = int(os.getenv("WTSP_SITE_MAX_BYTES", str(25 * 1024 * 1024)))
MAX_RETRIES = 2
USER_AGENT = "WTSP-SiteArchiveBot/1.0 (research preservation; https://github.com/andzi/WTSP)"
STAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)


def write_compact_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    tmp.replace(path)


def project_occurrence(row):
    return {k: row.get(k) for k in (
        "source_dataset", "historical_record_id", "source_code",
        "site_name_raw", "site_url_raw", "capture_url_candidate", "source_url"
    )}


def load_occurrences():
    out = []
    for path in QUEUE_PARTS:
        if not path.is_file():
            raise FileNotFoundError(f"Missing queue part: {path}")
        payload = json.loads(path.read_text(encoding="utf-8"))
        out.extend(payload.get("occurrences", []))
    return out


def normalize_candidate(raw):
    """Strictly validate; do not repair malformed historical source URLs."""
    if not isinstance(raw, str) or not raw or raw != raw.strip():
        return None, "blank_or_outer_whitespace"
    if re.search(r"[\s\x00-\x1f]", raw):
        return None, "embedded_whitespace_or_control"
    try:
        p = urlsplit(raw)
        if p.scheme.lower() not in ("http", "https"):
            return None, "missing_or_invalid_http_scheme"
        if not p.hostname:
            return None, "missing_hostname"
        if p.username or p.password:
            return None, "credentials_in_url"
        # Accessing port validates malformed port notation.
        _ = p.port
        host = p.hostname.encode("idna").decode("ascii").lower()
        netloc = host
        if p.port:
            netloc += f":{p.port}"
        if p.netloc.startswith("[") and ":" in p.hostname:
            netloc = f"[{host}]" + (f":{p.port}" if p.port else "")
        normalized = urlunsplit((p.scheme.lower(), netloc, p.path or "/", p.query, ""))
        return normalized, None
    except Exception:
        return None, "url_parse_error"


def build_state():
    occurrences = load_occurrences()
    grouped = {}
    rejected = []
    for row in occurrences:
        raw = row.get("capture_url_candidate") or row.get("site_url_raw", "")
        normalized, reason = normalize_candidate(raw)
        if not normalized:
            rejected.append({"reason": reason, "occurrence": row})
            continue
        grouped.setdefault(normalized, []).append(project_occurrence(row))
    write_compact_json(TARGET_INDEX_FILE, grouped)
    queue = sorted(grouped)
    return {
        "schema_version": 3,
        "scope": "Unique strictly valid HTTP(S) URL targets extracted from historical WTSP Index/preliminary rows; each target retains every source occurrence. Raw historical URLs remain unchanged in occurrence records.",
        "created_utc": datetime.now(timezone.utc).isoformat(),
        "queue": queue,
        "cursor": 0,
        "rejected_url_occurrences": rejected,
        "counts": {
            "source_url_occurrences": len(occurrences),
            "valid_unique_targets": len(queue),
            "rejected_occurrences": len(rejected),
            "captured_html_candidates": 0,
            "non_html_responses": 0,
            "failures": 0,
        },
        "results": [],
    }



def occurrence_key(row):
    return tuple(str(row.get(k) or "") for k in (
        "source_dataset", "historical_record_id", "source_code",
        "site_url_raw", "capture_url_candidate"
    ))


def merge_new_occurrences(state):
    """Append newly imported source occurrences without moving the cursor."""
    all_rows = load_occurrences()
    grouped = {}
    rejected = []
    for row in all_rows:
        candidate = row.get("capture_url_candidate") or row.get("site_url_raw", "")
        normalized, reason = normalize_candidate(candidate)
        if not normalized:
            rejected.append({"reason": reason, "occurrence": row})
        else:
            grouped.setdefault(normalized, []).append(project_occurrence(row))

    if TARGET_INDEX_FILE.exists():
        target_index = json.loads(TARGET_INDEX_FILE.read_text(encoding="utf-8"))
    else:
        target_index = {}

    known_targets = set(state.get("queue", []))
    for url in sorted(grouped):
        existing = target_index.setdefault(url, [])
        seen = {occurrence_key(x) for x in existing}
        for row in grouped[url]:
            key = occurrence_key(row)
            if key not in seen:
                existing.append(row)
                seen.add(key)
        if url not in known_targets:
            state["queue"].append(url)
            known_targets.add(url)

    rejected_existing = state.setdefault("rejected_url_occurrences", [])
    rejected_seen = {occurrence_key(x.get("occurrence", {})) for x in rejected_existing}
    for item in rejected:
        key = occurrence_key(item.get("occurrence", {}))
        if key not in rejected_seen:
            rejected_existing.append(item)
            rejected_seen.add(key)

    write_compact_json(TARGET_INDEX_FILE, target_index)
    state["counts"]["source_url_occurrences"] = len(all_rows)
    state["counts"]["valid_unique_targets"] = len(state["queue"])
    state["counts"]["rejected_occurrences"] = len(rejected_existing)
    state["complete"] = int(state.get("cursor", 0)) >= len(state["queue"])


def fetch(url):
    last = None
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            req = Request(url, headers={"User-Agent": USER_AGENT, "Accept": "text/html,application/xhtml+xml,*/*;q=0.2"})
            with urlopen(req, timeout=TIMEOUT) as response:
                status = response.status
                final_url = response.geturl()
                ctype = response.headers.get("Content-Type", "")
                chunks = []
                total = 0
                while True:
                    chunk = response.read(min(1024 * 1024, MAX_BYTES + 1 - total))
                    if not chunk:
                        break
                    total += len(chunk)
                    if total > MAX_BYTES:
                        return None, {
                            "requested_url": url, "final_url": final_url,
                            "http_status": status, "content_type": ctype,
                            "status": "response_too_large", "max_bytes": MAX_BYTES,
                            "attempts": attempt,
                        }
                    chunks.append(chunk)
                body = b"".join(chunks)
                return body, {
                    "requested_url": url, "final_url": final_url,
                    "http_status": status, "content_type": ctype,
                    "last_modified": response.headers.get("Last-Modified"),
                    "etag": response.headers.get("ETag"),
                    "byte_count": len(body),
                    "sha256": hashlib.sha256(body).hexdigest(),
                    "attempts": attempt,
                }
        except HTTPError as exc:
            body = b""
            try:
                body = exc.read(MAX_BYTES + 1)
            except Exception:
                pass
            last = {
                "requested_url": url, "final_url": exc.geturl(),
                "http_status": exc.code,
                "content_type": exc.headers.get("Content-Type", "") if exc.headers else "",
                "status": "http_error", "error": str(exc),
                "error_body_byte_count": len(body),
                "error_body_sha256": hashlib.sha256(body).hexdigest() if body and len(body) <= MAX_BYTES else None,
                "attempts": attempt,
            }
            if exc.code not in (408, 425, 429, 500, 502, 503, 504):
                break
        except (URLError, TimeoutError, OSError) as exc:
            last = {"requested_url": url, "status": "network_error", "error": str(exc), "attempts": attempt}
        except Exception as exc:
            last = {"requested_url": url, "status": "unexpected_error", "error_type": type(exc).__name__, "error": str(exc), "attempts": attempt}
        if attempt < MAX_RETRIES:
            time.sleep(attempt * 2)
    return None, last or {"requested_url": url, "status": "failed_capture"}


MAPBOX_TOKEN_RE = re.compile(rb"(?<![A-Za-z0-9])(?:pk|sk)\.[A-Za-z0-9._-]{20,}")


def redact_embedded_tokens(body):
    """Redact detected Mapbox access tokens before publishing archived HTML."""
    matches = list(MAPBOX_TOKEN_RE.finditer(body))
    if not matches:
        return body, []
    redacted = MAPBOX_TOKEN_RE.sub(b"[REDACTED_MAPBOX_TOKEN]", body)
    return redacted, [
        {"type": "mapbox_access_token", "byte_offset": m.start(),
         "byte_length": m.end() - m.start(),
         "replacement": "[REDACTED_MAPBOX_TOKEN]"}
        for m in matches
    ]


def classify(url, info, body):
    ctype = (info.get("content_type") or "").lower()
    final = info.get("final_url") or url
    path = (urlsplit(final).path or "/").lower().rstrip("/")
    if info.get("http_status", 0) < 200 or info.get("http_status", 0) >= 300:
        return "http_non_success"
    if path.endswith(("/404", "/404.html", "/404.htm", "/not-found")):
        return "possible_not_found_page"
    if "html" in ctype or body.lstrip()[:100].lower().startswith((b"<!doctype html", b"<html")):
        return "http_ok_html_candidate"
    return "http_ok_non_html"


def main():
    if STATE_FILE.exists():
        state = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        if state.get("schema_version") == 1:
            write_json(STATE_DIR / "checkpoint-v1-invalid-url-regex.json", state)
            state = build_state()
        elif state.get("schema_version") == 2:
            legacy_index = state.pop("occurrences_by_url", {})
            target_index = {
                url: [project_occurrence(row) for row in rows]
                for url, rows in legacy_index.items()
            }
            write_compact_json(TARGET_INDEX_FILE, target_index)
            for event in state.get("results", []):
                event.pop("source_occurrence_refs", None)
            state["schema_version"] = 3
        elif state.get("schema_version") != 3:
            raise RuntimeError("Checkpoint schema mismatch; refusing to overwrite.")
    else:
        state = build_state()

    state["counts"].setdefault("redacted_response_bodies", 0)
    state["counts"].setdefault("redacted_token_occurrences", 0)
    merge_new_occurrences(state)
    queue = state["queue"]
    cursor = int(state.get("cursor", 0))
    if cursor >= len(queue):
        state["complete"] = True
        state["updated_utc"] = datetime.now(timezone.utc).isoformat()
        write_compact_json(STATE_FILE, state)
        print("CHECKPOINT", json.dumps({
            "cursor": cursor, "total_targets": len(queue), "remaining": 0,
            "counts": state["counts"], "complete": True,
            "rejected_url_occurrences": len(state["rejected_url_occurrences"]),
        }), flush=True)
        return 0
    batch_id = STAMP
    batch_dir = BATCH_DIR / batch_id
    batch_dir.mkdir(parents=True, exist_ok=False)
    events = []
    stop = min(cursor + BATCH_SIZE, len(queue))
    target_index = json.loads(TARGET_INDEX_FILE.read_text(encoding="utf-8"))

    for index in range(cursor, stop):
        url = queue[index]
        body, info = fetch(url)
        info["batch_id"] = batch_id
        info["target_index"] = index
        info["source_occurrence_count"] = len(target_index.get(url, []))
        info["source_occurrence_refs"] = target_index.get(url, [])

        if body is None:
            events.append(info)
            state["counts"]["failures"] += 1
            print("FAIL", url, info.get("status"), info.get("error", ""), flush=True)
            continue

        # Preserve original response hash/size, but do not publish detected
        # access tokens. Archive bytes have their own explicit hash/size.
        info["response_byte_count"] = info.get("byte_count")
        info["response_sha256"] = info.get("sha256")
        body, redactions = redact_embedded_tokens(body)
        info["secret_redactions"] = redactions
        info["archive_byte_count"] = len(body)
        info["archive_sha256"] = hashlib.sha256(body).hexdigest()
        if redactions:
            state["counts"]["redacted_response_bodies"] += 1
            state["counts"]["redacted_token_occurrences"] += len(redactions)

        status = classify(url, info, body)
        host = re.sub(r"[^A-Za-z0-9.-]+", "-", urlsplit(info.get("final_url") or url).hostname or "unknown")
        digest = hashlib.sha256(url.encode("utf-8")).hexdigest()[:16]
        ext = ".html" if status in {"http_ok_html_candidate", "possible_not_found_page"} else ".bin"
        rel = Path("responses") / host / f"{digest}{ext}"
        target = batch_dir / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(body)
        info["status"] = status
        info["archive_path"] = str(target)
        info["homepage_root_path"] = (urlsplit(url).path or "/") in ("", "/")
        info["final_host_matches_requested"] = (urlsplit(url).hostname or "").lower() == (urlsplit(info.get("final_url") or url).hostname or "").lower()
        if status == "http_ok_html_candidate":
            state["counts"]["captured_html_candidates"] += 1
        else:
            state["counts"]["non_html_responses"] += 1
        events.append(info)
        print("CAPTURE", status, url, info["archive_byte_count"],
              "redactions", len(redactions), flush=True)

    manifest = {
        "batch_id": batch_id,
        "created_utc": datetime.now(timezone.utc).isoformat(),
        "cursor_start": cursor,
        "cursor_end": stop,
        "batch_size": BATCH_SIZE,
        "processed": len(events),
        "events": events,
    }
    write_json(batch_dir / "batch-manifest.json", manifest)
    state["cursor"] = stop
    state["updated_utc"] = datetime.now(timezone.utc).isoformat()
    state["last_batch_id"] = batch_id
    state["results"].extend({k: v for k, v in event.items() if k != "source_occurrence_refs"} for event in events)
    state["complete"] = stop >= len(queue)
    write_compact_json(STATE_FILE, state)

    print("CHECKPOINT", json.dumps({
        "cursor": state["cursor"], "total_targets": len(queue),
        "remaining": len(queue) - state["cursor"],
        "counts": state["counts"], "complete": state["complete"],
        "rejected_url_occurrences": len(state["rejected_url_occurrences"]),
    }), flush=True)
    return 0 if state["complete"] else 10


if __name__ == "__main__":
    sys.exit(main())
