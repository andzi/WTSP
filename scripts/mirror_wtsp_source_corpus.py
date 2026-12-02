#!/usr/bin/env python3
"""Resumable, bounded WTSP source mirror (V_1 hardened: byte validation, honest reuse status, size policy).

Each invocation processes one small batch and writes a durable checkpoint,
batch manifest and batch inventory. The workflow commits/pushes that batch
before invoking this script again.
"""
import hashlib
import json
import os
import re
import sys
import time
from collections import deque
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, unquote, urljoin, urlsplit, urlunsplit
from urllib.request import Request, urlopen

from wtsp_validate_V_1 import classify_bytes_V_1  # V_1: bytes must match claimed type

REGISTRY = Path("data/source-artifacts.jsonl")
ASSET_REGISTRY = Path("data/linked-assets.jsonl")
SOURCE_REGISTER = Path("sources/source-register.md")
STATE_DIR = Path("data/full-mirror-state")
STATE_FILE = STATE_DIR / "checkpoint.json"
BATCH_DIR = Path("data/source-captures/full-mirror-batches")
INVENTORY_DIR = Path("data/full-mirror-inventory/batches")
TOP = "https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-Catalog-TopPage.html"
PROJECT_INDEX = "https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-index.html"
SOURCE_DOCS = "https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html"
USER_AGENT = "WTSP-ArchiveBot/2.0 (research preservation; https://github.com/andzi/WTSP)"
BATCH_SIZE = max(1, min(int(os.getenv("WTSP_BATCH_SIZE", "25")), 100))
TIMEOUT = int(os.getenv("WTSP_TIMEOUT_SECONDS", "60"))
DEFAULT_MAX_BYTES = 1024 * 1024 * 1024 if os.getenv("WTSP_USE_LFS") == "1" else 100 * 1024 * 1024
MAX_BYTES = int(os.getenv("WTSP_MAX_RESPONSE_BYTES", str(DEFAULT_MAX_BYTES)))
LFS_EXT_V_1 = {".mp4", ".mov", ".mp3", ".wav", ".avi", ".m4v"}  # V_1: only these are LFS-tracked
NON_LFS_MAX_BYTES_V_1 = 95 * 1024 * 1024  # V_1: stay under GitHub's 100 MB hard push limit
MANIFEST_V_1 = Path("data/canonical-manifest_V_1.jsonl")
MAX_RETRIES = 3


def max_bytes_for_V_1(url):
    """V_1: large limit only for LFS-tracked media, 95 MiB for everything else."""
    ext = Path(unquote(urlsplit(url).path)).suffix.lower()
    return MAX_BYTES if ext in LFS_EXT_V_1 else min(MAX_BYTES, NON_LFS_MAX_BYTES_V_1)


def alias_map_V_1():
    """V_1: old raw-capture path -> canonical path after dedupe."""
    out = {}
    if MANIFEST_V_1.exists():
        for line in MANIFEST_V_1.read_text(encoding="utf-8").splitlines():
            row = json.loads(line)
            for alias in row["removed_aliases"]:
                out[alias] = row["canonical"]
    return out

STAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
BATCH_ID = STAMP

EXTS = {
    ".doc", ".docx", ".pdf", ".ppt", ".pptx", ".xls", ".xlsx", ".zip", ".7z", ".rar",
    ".jpg", ".jpeg", ".png", ".gif", ".svg", ".webp", ".bmp", ".tif", ".tiff", ".ico",
    ".mp4", ".mov", ".mp3", ".wav", ".avi", ".m4v", ".css", ".js"
}

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src", "data", "poster"):
            value = attrs.get(key)
            if value:
                self.urls.append(value.strip())

def normalize(url):
    try:
        p = urlsplit(url.strip())
        if p.scheme.lower() not in ("http", "https") or not p.netloc:
            return None
        # Quote literal spaces/control characters while preserving existing escapes.
        raw_path = re.sub(r"%(?![0-9A-Fa-f]{2})", "%25", p.path or "/")
        path = quote(raw_path, safe="/%:@!$&'()*+,;=-._~")
        query = quote(p.query, safe="=&?/:@!$'()*+,;%-._~")
        return urlunsplit((p.scheme.lower(), p.netloc.lower(), path, query, ""))
    except Exception:
        return None

INCLUDE_EXTERNAL_V_1 = os.getenv("WTSP_INCLUDE_EXTERNAL") == "1"  # V_1: third-party links are out of project scope


def in_scope_V_1(url):
    """V_1: only Toru Nakagawa's material unless WTSP_INCLUDE_EXTERNAL=1."""
    p = urlsplit(url)
    return INCLUDE_EXTERNAL_V_1 or (p.hostname in {"www.osaka-gu.ac.jp", "osaka-gu.ac.jp", "www.ogjc.osaka-gu.ac.jp", "ogjc.osaka-gu.ac.jp"} and p.path.startswith("/php/nakagawa/"))


def is_wtsp_page(url):
    p = urlsplit(url)
    return p.hostname in {
        "www.osaka-gu.ac.jp", "osaka-gu.ac.jp",
        "www.ogjc.osaka-gu.ac.jp", "ogjc.osaka-gu.ac.jp"
    } and "/php/nakagawa/TRIZ/eTRIZ/eWTSP/" in p.path

def is_asset(url, content_type=""):
    ext = Path(unquote(urlsplit(url).path)).suffix.lower()
    ct = content_type.lower()
    return ext in EXTS or any(x in ct for x in (
        "application/pdf", "officedocument", "msword", "ms-excel",
        "powerpoint", "image/", "audio/", "video/", "application/zip"
    ))

def safe_name(url, content_type=""):
    p = urlsplit(url)
    leaf = Path(unquote(p.path)).name or "index"
    leaf = re.sub(r"[^A-Za-z0-9._-]+", "-", leaf)[:120]
    if not Path(leaf).suffix:
        if "html" in content_type.lower():
            leaf += ".html"
        elif "pdf" in content_type.lower():
            leaf += ".pdf"
        else:
            leaf += ".bin"
    return leaf

def load_jsonl(path):
    if not path.exists():
        return []
    rows = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.strip():
            try:
                rows.append(json.loads(line))
            except Exception:
                print("WARN V_1: skipped unparsable JSONL line in", path, flush=True)  # V_1: never drop silently
                continue
    return rows

def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)

def seed_urls():
    known = {}
    for row in load_jsonl(REGISTRY) + load_jsonl(ASSET_REGISTRY):
        url = row.get("source_url")
        if url:
            known.setdefault(normalize(url), row)
    seeds = {TOP, PROJECT_INDEX, SOURCE_DOCS}
    if SOURCE_REGISTER.exists():
        text = SOURCE_REGISTER.read_text(encoding="utf-8")
        for url in re.findall(r"https?://[^\s|)<>]+", text):
            seeds.add(url.rstrip(".,;"))
    for url, row in known.items():
        if url and row.get("format") in {"html", "web_article"}:
            seeds.add(url)
    return sorted({normalize(x) for x in seeds if normalize(x) and in_scope_V_1(normalize(x))}), known  # V_1: scope filter

def fetch(url):
    last_error = None
    parts = urlsplit(url)
    request_url = url
    limit = max_bytes_for_V_1(url)  # V_1
    if parts.hostname in {"www.ogjc.osaka-gu.ac.jp", "ogjc.osaka-gu.ac.jp"}:
        request_url = urlunsplit((parts.scheme, "www.osaka-gu.ac.jp", parts.path, parts.query, ""))
    for attempt in range(1, MAX_RETRIES + 1):
        try:
            request = Request(request_url, headers={"User-Agent": USER_AGENT})
            with urlopen(request, timeout=TIMEOUT) as response:
                length = response.headers.get("Content-Length")
                if length and int(length) > limit:
                    return None, {
                        "requested_url": url, "request_url": request_url, "final_url": response.geturl(),
                        "http_status": response.status, "content_type": response.headers.get("Content-Type", ""),
                        "status": "response_too_large", "declared_bytes": int(length),
                        "max_bytes": limit, "attempts": attempt
                    }
                chunks = []
                total = 0
                while True:
                    chunk = response.read(1024 * 1024)
                    if not chunk:
                        break
                    total += len(chunk)
                    if total > limit:
                        return None, {
                            "requested_url": url, "final_url": response.geturl(),
                            "http_status": response.status, "content_type": response.headers.get("Content-Type", ""),
                            "status": "response_too_large", "byte_count_observed": total,
                            "max_bytes": limit, "attempts": attempt
                        }
                    chunks.append(chunk)
                body = b"".join(chunks)
                return body, {
                    "requested_url": url, "final_url": response.geturl(),
                    "http_status": response.status, "content_type": response.headers.get("Content-Type", ""),
                    "last_modified": response.headers.get("Last-Modified"),
                    "etag": response.headers.get("ETag"), "byte_count": len(body),
                    "sha256": hashlib.sha256(body).hexdigest(), "attempts": attempt
                }
        except HTTPError as exc:
            last_error = {"error_type": "HTTPError", "http_status": exc.code, "error": str(exc)}
            # Retry only transient server/rate-limit responses.
            if exc.code not in (408, 425, 429, 500, 502, 503, 504):
                break
            retry_after = exc.headers.get("Retry-After") if exc.headers else None
            try:
                delay = min(int(retry_after), 20) if retry_after else 2 ** attempt
            except ValueError:
                delay = 2 ** attempt
        except Exception as exc:
            last_error = {"error_type": type(exc).__name__, "error": str(exc)}
            delay = 2 ** attempt
        if attempt < MAX_RETRIES:
            time.sleep(min(delay, 20))
    return None, {
        "requested_url": url, "status": "failed_capture",
        "attempts": MAX_RETRIES, **(last_error or {"error": "unknown failure"})
    }

def recover_unresolved_failures():
    latest = {}
    if INVENTORY_DIR.exists():
        for path in sorted(INVENTORY_DIR.glob("*.jsonl")):
            for row in load_jsonl(path):
                url = row.get("requested_url") or row.get("url")
                if url:
                    latest[url] = row
    failures = {}
    for url, row in latest.items():
        if row.get("status") not in {"failed_capture", "response_too_large"}:
            continue
        host = (urlsplit(url).hostname or "").lower()
        # These were truncated artifacts of the earlier over-escaped seed regex,
        # not valid source URLs. The corrected parser re-adds the full source URL.
        if host in {"www.o", "www.ogjc.o"} or url == "https://www.linkedin.com/pul":
            continue
        failures[url] = row
    return failures
def main():
    seeds, known = seed_urls()
    if STATE_FILE.exists():
        state = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        if state.get("scope_version") != 1:
            raise RuntimeError("Checkpoint scope version mismatch; do not overwrite it.")
    else:
        state = {
            "scope_version": 1, "created_utc": datetime.now(timezone.utc).isoformat(),
            "scope": "WTSP eWTSP HTML pages recursively plus explicitly linked recognized assets; excludes third-party catalog-listed sites.",
            "queue": seeds, "queued": seeds, "visited": [], "counts": {"pages": 0, "assets": 0, "failures": 0}
        }

    queue = deque(state.get("queue", []))
    queued = set(state.get("queued", []))
    visited = set(state.get("visited", []))
    unresolved = {x.get("requested_url"): x for x in state.get("unresolved_failures", []) if x.get("requested_url")}
    if not state.get("unresolved_failures"):
        unresolved.update(recover_unresolved_failures())
    # Merge correctly parsed seeds into an existing checkpoint after parser fixes.
    for seed in seeds:
        if seed not in queued and seed not in visited:
            queue.append(seed)
            queued.add(seed)
    aliases = alias_map_V_1()  # V_1
    batch_pages, batch_assets, batch_failures, batch_events = [], [], [], []
    processed = 0
    batch_root = BATCH_DIR / BATCH_ID
    batch_root.mkdir(parents=True, exist_ok=False)

    while queue and processed < BATCH_SIZE:
        url = queue.popleft()
        if url in visited:
            continue
        visited.add(url)
        processed += 1
        body = None
        info = None
        ctype = ""

        existing = known.get(url) or known.get(url.replace("www.ogjc.osaka-gu.ac.jp", "www.osaka-gu.ac.jp"))
        archive = existing.get("raw_archive", {}).get("path") if existing else None
        archive = archive if (archive and Path(archive).is_file()) else (aliases.get(archive) if archive else None)  # V_1: resolve deduped path
        if archive and Path(archive).is_file():
            body = Path(archive).read_bytes()
            ctype = existing.get("raw_archive", {}).get("content_type", "")
            info = {
                "requested_url": url, "final_url": None, "http_status": None,  # V_1: nothing was fetched, do not claim HTTP 200
                "content_type": ctype, "byte_count": len(body),
                "sha256": hashlib.sha256(body).hexdigest(), "status": "reused_not_refetched",
                "reused_archive_path": archive
            }
        else:
            body, info = fetch(url)

        if body is None:
            info["batch_id"] = BATCH_ID
            batch_failures.append(info)
            batch_events.append(info)
            if info.get("status") in {"failed_capture", "response_too_large"}:
                unresolved[url] = info
            print("FAIL", url, info.get("status"), info.get("error", ""), flush=True)
            continue

        unresolved.pop(url, None)
        final = normalize(info.get("final_url") or url) or url
        ctype = info.get("content_type", "")
        is_file = is_asset(final, ctype)
        if not info.get("reused_archive_path"):
            vstatus, vreason = classify_bytes_V_1(body, Path(unquote(urlsplit(final).path)).suffix)  # V_1
            if vstatus not in ("ok",):
                info.update({"status": "invalid_capture_" + vstatus, "valid_source_capture": False, "validation_reason_V_1": vreason, "batch_id": BATCH_ID})
                info.pop("sha256", None)
                batch_failures.append(info)
                batch_events.append(info)
                unresolved[url] = info
                print("INVALID_V_1", vstatus, url, vreason, flush=True)
                continue
            host = re.sub(r"[^A-Za-z0-9.-]+", "-", urlsplit(final).hostname or "host")
            relative = Path("resources") / host / (hashlib.sha256(final.encode()).hexdigest()[:12] + "-" + safe_name(final, ctype))
            target = batch_root / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(body)
            info["archive_path"] = str(target)
        info["source_url"] = url
        info["batch_id"] = BATCH_ID

        final_path = unquote(urlsplit(final).path).lower().rstrip("/")
        if "html" in ctype.lower() and final_path.endswith(("/404.html", "/404.htm")):
            # Preserve the returned bytes, but do not count a university 404 page
            # returned with HTTP 200 as a successful WTSP page or linked asset.
            info["status"] = "http_200_not_found_html"
            info["response_classification"] = "http_200_not_found_html"
            info["valid_source_capture"] = False
            batch_failures.append(info)
            batch_events.append(info)
            print("NOT_FOUND", url, "redirected to", final, flush=True)
            continue

        if is_file:
            info["status"] = info.get("status", "archived")
            info["valid_source_capture"] = True
            batch_assets.append(info)
            batch_events.append(info)
        elif is_wtsp_page(final) or "html" in ctype.lower() or body.lstrip()[:100].lower().startswith((b"<!doctype html", b"<html")):
            info["status"] = info.get("status", "archived")
            info["valid_source_capture"] = True
            batch_pages.append(info)
            batch_events.append(info)
            parser = Links()
            try:
                parser.feed(body.decode("utf-8", errors="replace"))
                for href in parser.urls:
                    if not href or href.startswith(("mailto:", "javascript:", "data:", "#")):
                        continue
                    nxt = normalize(urljoin(final, href))
                    if not nxt or nxt in queued or nxt in visited:
                        continue
                    if is_wtsp_page(nxt) or (is_asset(nxt) and in_scope_V_1(nxt)):
                        queue.append(nxt)
                        queued.add(nxt)
            except Exception as exc:
                failure = {"url": url, "status": "link_parse_failed", "error": str(exc), "batch_id": BATCH_ID}
                batch_failures.append(failure)
                batch_events.append(failure)
        else:
            info["status"] = "archived_unclassified_response"
            batch_assets.append(info)
            batch_events.append(info)
        print("OK", info["status"], url, info["byte_count"], flush=True)

    # Retry unresolved URLs in bounded passes: one normal retry, then one
    # LFS-enabled retry pass for large assets after LFS is configured.
    retry_passes = state.get("retry_passes", 1 if state.get("retry_phase", False) else 0)
    allow_retry = retry_passes == 0 or (retry_passes == 1 and os.getenv("WTSP_USE_LFS") == "1")
    if not queue and unresolved and retry_passes < 2 and allow_retry:
        retry_urls = sorted(unresolved)
        for retry_url in retry_urls:
            visited.discard(retry_url)
            queue.append(retry_url)
        retry_passes += 1
        state["retry_passes"] = retry_passes
        state["retry_phase"] = True
    remaining = list(queue)
    state["unresolved_failures"] = list(unresolved.values())
    state["queue"] = remaining
    state["queued"] = sorted(queued)
    state["visited"] = sorted(visited)
    state["updated_utc"] = datetime.now(timezone.utc).isoformat()
    state["last_batch_id"] = BATCH_ID
    state["counts"]["pages"] += len(batch_pages)
    state["counts"]["assets"] += len(batch_assets)
    state["counts"]["failures"] += len(batch_failures)
    state["last_batch"] = {
        "batch_id": BATCH_ID, "processed": processed, "pages": len(batch_pages),
        "assets": len(batch_assets), "failures": len(batch_failures), "remaining": len(remaining)
    }
    write_json(STATE_FILE, state)

    manifest = {
        "batch_id": BATCH_ID, "generated_utc": datetime.now(timezone.utc).isoformat(),
        "scope": state["scope"], "batch_size_limit": BATCH_SIZE, "processed": processed,
        "pages": batch_pages, "assets": batch_assets, "failures": batch_failures,
        "remaining_queue_count": len(remaining), "cumulative_counts": state["counts"],
        "unresolved_failures": len(unresolved),
        "complete": len(remaining) == 0 and len(unresolved) == 0
    }
    write_json(batch_root / "batch-manifest.json", manifest)
    INVENTORY_DIR.mkdir(parents=True, exist_ok=True)
    inventory_path = INVENTORY_DIR / (BATCH_ID + ".jsonl")
    inventory_path.write_text("".join(json.dumps(x, ensure_ascii=False) + "\n" for x in batch_events), encoding="utf-8")

    result = {
        "batch_id": BATCH_ID, "processed": processed, "pages": len(batch_pages),
        "assets": len(batch_assets), "failures": len(batch_failures),
        "remaining": len(remaining), "unresolved_failures": len(unresolved), "cumulative_counts": state["counts"],
        "manifest": str(batch_root / "batch-manifest.json"),
        "checkpoint": str(STATE_FILE), "inventory": str(inventory_path),
        "complete": manifest["complete"]
    }
    print("BATCH_RESULT " + json.dumps(result), flush=True)
    # Exit 10 means another bounded batch is needed; 0 means queue exhausted.
    sys.exit(10 if remaining else 0)

if __name__ == "__main__":
    main()
