#!/usr/bin/env python3
"""Byte-preserving, resumable archive of non-HTML documents linked from the WTSP country HTML mirror."""
import hashlib
import json
import os
import re
import sys
import time
from collections import defaultdict
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import unquote, urljoin, urlsplit, urlunsplit
from urllib.request import Request, urlopen

HTML_ROOT = Path("eWTSP-html")
STATE_DIR = Path("data/ewtsp-linked-doc-mirror")
STATE_FILE = STATE_DIR / "checkpoint.json"
INVENTORY_FILE = STATE_DIR / "discovered-documents.json"
EVENTS_FILE = STATE_DIR / "capture-events.jsonl"
BATCH_ROOT = Path("data/source-captures/ewtsp-linked-documents")
OUTPUT_ROOT = Path("eWTSP-files")
REPORT = Path("docs/research-reports/ewtsp-linked-documents-mirror-status.md")
EXTENSIONS = {".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx",
              ".rtf", ".odt", ".ods", ".odp", ".txt", ".zip"}
MAX_BATCH = max(1, min(int(os.getenv("EWTSP_DOC_BATCH_SIZE", "10")), 25))
MAX_BYTES = int(os.getenv("EWTSP_DOC_MAX_BYTES", str(100 * 1024 * 1024)))
TIMEOUT = int(os.getenv("EWTSP_DOC_TIMEOUT", "90"))
STAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")

class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.values = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src", "data"):
            value = attrs.get(key)
            if value:
                self.values.append(value.strip())

def normalize(url):
    p = urlsplit(url.strip())
    if p.scheme.lower() not in ("http", "https") or not p.netloc:
        return None
    return urlunsplit((p.scheme.lower(), p.netloc.lower(), p.path or "/", p.query, ""))

def safe_part(value):
    value = unquote(value)
    value = re.sub(r"[^A-Za-z0-9._-]+", "-", value).strip(".-")
    return value or "_"

def load_country_sources():
    source_map = {}
    country_order = {}
    for manifest_path in sorted(Path("data/ewtsp-html-mirror").glob("*.json")):
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except Exception:
            continue
        code = manifest.get("country_code") or manifest_path.stem
        country = manifest.get("country") or code
        country_order[code] = {"country": country, "code": code}
        for source_url, record in manifest.get("records", {}).items():
            local = record.get("path")
            if local and record.get("status") == 200:
                source_map[Path(local).as_posix()] = {
                    "source_url": source_url, "country_code": code, "country": country
                }
    return source_map, country_order

def discover():
    source_map, country_order = load_country_sources()
    discovered = {}
    html_paths = sorted(HTML_ROOT.rglob("*.html"))
    unmapped = []
    link_occurrences = 0
    for html_path in html_paths:
        local = html_path.as_posix()
        source = source_map.get(local)
        if not source:
            unmapped.append(local)
            continue
        parser = LinkParser()
        parser.feed(html_path.read_text(encoding="utf-8", errors="replace"))
        for href in parser.values:
            if not href or href.startswith(("mailto:", "javascript:", "data:", "#")):
                continue
            url = normalize(urljoin(source["source_url"], href))
            if not url:
                continue
            ext = Path(unquote(urlsplit(url).path)).suffix.lower()
            if ext not in EXTENSIONS:
                continue
            link_occurrences += 1
            row = discovered.setdefault(url, {
                "url": url, "extension": ext, "source_references": [],
                "country_codes": set(), "primary_country_code": source["country_code"]
            })
            ref = {"country_code": source["country_code"], "country": source["country"],
                   "source_page_path": local, "source_page_url": source["source_url"],
                   "original_link": href}
            if ref not in row["source_references"]:
                row["source_references"].append(ref)
            row["country_codes"].add(source["country_code"])
            if source["country_code"] < row["primary_country_code"]:
                row["primary_country_code"] = source["country_code"]

    rows = []
    for row in discovered.values():
        row["country_codes"] = sorted(row["country_codes"])
        row["source_references"].sort(key=lambda x: (x["country_code"], x["source_page_path"], x["original_link"]))
        row["source_groups"] = row["country_codes"]
        rows.append(row)
    rows.sort(key=lambda x: (x["primary_country_code"], x["url"]))
    inventory = {
        "generated_utc": datetime.now(timezone.utc).isoformat(),
        "scope": "Recognized non-HTML document links in the 83-page eWTSP-html mirror; no third-party website crawling.",
        "html_pages_scanned": len(html_paths),
        "unmapped_html_paths": unmapped,
        "document_link_occurrences": link_occurrences,
        "unique_document_urls": len(rows),
        "extensions": sorted(EXTENSIONS),
        "documents": rows
    }
    return inventory, country_order

def output_path(url):
    p = urlsplit(url)
    parts = [safe_part(x) for x in unquote(p.path).split("/") if x]
    host = safe_part(p.hostname or "unknown-host")
    marker = "/php/nakagawa/TRIZ/eTRIZ/eWTSP/"
    decoded_path = unquote(p.path)
    if host.endswith("osaka-gu.ac.jp") and marker in decoded_path:
        tail = decoded_path.split(marker, 1)[1]
        rel = Path("eWTSP-files") / Path(*[safe_part(x) for x in tail.split("/") if x])
    else:
        rel = Path("eWTSP-files") / "external" / host / Path(*parts)
    if not rel.suffix:
        rel = rel.with_name(rel.name + ".bin")
    return rel

def fetch_one(row):
    url = row["url"]
    last = None
    for attempt in range(1, 4):
        try:
            req = Request(url, headers={"User-Agent": "WTSP-eWTSP-archive/1.0"})
            with urlopen(req, timeout=TIMEOUT) as response:
                declared = response.headers.get("Content-Length")
                if declared and int(declared) > MAX_BYTES:
                    return None, {"status": "response_too_large", "declared_bytes": int(declared), "attempts": attempt}
                chunks, total = [], 0
                while True:
                    chunk = response.read(1024 * 1024)
                    if not chunk:
                        break
                    total += len(chunk)
                    if total > MAX_BYTES:
                        return None, {"status": "response_too_large", "observed_bytes": total, "attempts": attempt}
                    chunks.append(chunk)
                body = b"".join(chunks)
                ctype = response.headers.get("Content-Type", "")
                if "text/html" in ctype.lower() or body.lstrip()[:100].lower().startswith((b"<!doctype html", b"<html")):
                    return None, {"status": "unexpected_html_response", "http_status": response.status,
                                  "final_url": response.geturl(), "content_type": ctype, "attempts": attempt}
                return body, {
                    "status": "archived", "requested_url": url, "final_url": response.geturl(),
                    "http_status": response.status, "content_type": ctype,
                    "last_modified": response.headers.get("Last-Modified"), "etag": response.headers.get("ETag"),
                    "byte_count": len(body), "sha256": hashlib.sha256(body).hexdigest(), "attempts": attempt
                }
        except HTTPError as exc:
            last = {"error_type": "HTTPError", "http_status": exc.code, "error": str(exc)}
            if exc.code not in (408, 425, 429, 500, 502, 503, 504):
                break
            delay = min(int(exc.headers.get("Retry-After", "2")), 20) if exc.headers else 2 ** attempt
        except Exception as exc:
            last = {"error_type": type(exc).__name__, "error": str(exc)}
            delay = 2 ** attempt
        if attempt < 3:
            time.sleep(min(delay, 20))
    return None, {"status": "failed", "attempts": 3, **(last or {"error": "unknown"})}

def write_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temp.replace(path)

def append_event(event):
    EVENTS_FILE.parent.mkdir(parents=True, exist_ok=True)
    with EVENTS_FILE.open("a", encoding="utf-8") as f:
        f.write(json.dumps(event, ensure_ascii=False) + "\n")

def write_report(state, country_order):
    rows = state["documents"]
    stats = defaultdict(lambda: {"found": 0, "archived": 0, "failed": 0, "pending": 0})
    for row in rows:
        code = row["primary_country_code"]
        stats[code]["found"] += 1
        stats[code][row["status"]] += 1 if row["status"] in ("archived", "failed", "pending") else 0
    lines = [
        "# eWTSP linked non-HTML document mirror — status",
        "",
        "**Scope:** PDF, DOC/DOCX, XLS/XLSX, PPT/PPTX, RTF, ODT/ODS/ODP, TXT and ZIP links found in the country HTML mirror. This operation does not crawl listed third-party websites.",
        "",
        f"- HTML files scanned: {state.get('html_pages_scanned', 0)}",
        f"- Document-link occurrences: {state.get('document_link_occurrences', 0)}",
        f"- Globally unique document URLs: {len(rows)}",
        f"- Archived: {sum(1 for x in rows if x['status']=='archived')}",
        f"- Failed: {sum(1 for x in rows if x['status']=='failed')}",
        f"- Pending: {sum(1 for x in rows if x['status']=='pending')}",
        f"- Last updated (UTC): {datetime.now(timezone.utc).isoformat()}",
        "",
        "| Source country / group | Unique document URLs | Archived | Failed | Pending |",
        "|---|---:|---:|---:|---:|"
    ]
    codes = sorted(set(country_order) | set(stats))
    for code in codes:
        s = stats[code]
        if s["found"]:
            label = country_order.get(code, {}).get("country", code)
            lines.append(f"| {label} | {s['found']} | {s['archived']} | {s['failed']} | {s['pending']} |")
    lines += [
        "",
        "## Capture records",
        "",
        "- [Discovered URL inventory](../../data/ewtsp-linked-doc-mirror/discovered-documents.json)",
        "- [Durable checkpoint](../../data/ewtsp-linked-doc-mirror/checkpoint.json)",
        "- [Append-only capture events](../../data/ewtsp-linked-doc-mirror/capture-events.jsonl)",
        "- [Archived files](../../eWTSP-files/)",
        "",
        "Each successful record retains the requested and final URLs, HTTP status, content type, validators, byte count, SHA-256, destination path, and every source HTML reference. Duplicate URLs are downloaded once globally and retain all source references.",
        "",
        "A zero pending count is not completion if any failures remain. All failures must be resolved or explicitly classified."
    ]
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text("\n".join(lines) + "\n", encoding="utf-8")

def main():
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    if not STATE_FILE.exists():
        inventory, country_order = discover()
        write_json(INVENTORY_FILE, inventory)
        docs = []
        for row in inventory["documents"]:
            docs.append({**row, "status": "pending"})
        state = {**{k:v for k,v in inventory.items() if k != "documents"},
                 "created_utc": datetime.now(timezone.utc).isoformat(),
                 "cursor": 0, "documents": docs}
        write_json(STATE_FILE, state)
    else:
        state = json.loads(STATE_FILE.read_text(encoding="utf-8"))
        _, country_order = load_country_sources()
    docs = state["documents"]
    cursor = int(state.get("cursor", 0))
    end = min(cursor + MAX_BATCH, len(docs))
    batch_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    batch_dir = BATCH_ROOT / batch_id
    batch_dir.mkdir(parents=True, exist_ok=False)
    batch = {"batch_id": batch_id, "started_utc": datetime.now(timezone.utc).isoformat(),
             "cursor_start": cursor, "cursor_end": end, "files": [], "failures": []}

    for index in range(cursor, end):
        row = docs[index]
        body, info = fetch_one(row)
        event = {"index": index, "url": row["url"], "primary_country_code": row["primary_country_code"],
                 "source_groups": row["source_groups"], "source_references": row["source_references"], **info}
        if body is not None:
            rel = output_path(row["url"])
            target = rel
            if target.exists():
                existing_hash = hashlib.sha256(target.read_bytes()).hexdigest()
                if existing_hash != info["sha256"]:
                    target = target.with_name(target.stem + "--" + hashlib.sha256(row["url"].encode()).hexdigest()[:10] + target.suffix)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(body)
            event["path"] = target.as_posix()
            row.update({"status": "archived", "path": target.as_posix(), **info})
            batch["files"].append(event)
            print(f"OK [{index+1}/{len(docs)}] {target} {len(body)} bytes sha256={info['sha256']}", flush=True)
        else:
            row.update({"status": "failed", "failure": info})
            batch["failures"].append(event)
            print(f"FAILED [{index+1}/{len(docs)}] {row['url']} {info}", flush=True)
        append_event(event)

    state["cursor"] = end
    state["updated_utc"] = datetime.now(timezone.utc).isoformat()
    state["last_batch"] = {"batch_id": batch_id, "processed": end-cursor,
                           "archived": len(batch["files"]), "failed": len(batch["failures"]),
                           "remaining": len(docs)-end}
    batch["completed_utc"] = datetime.now(timezone.utc).isoformat()
    batch["remaining"] = len(docs)-end
    write_json(batch_dir / "batch-manifest.json", batch)
    write_json(STATE_FILE, state)
    write_report(state, country_order)
    print("BATCH_RESULT " + json.dumps(state["last_batch"]), flush=True)
    if end < len(docs):
        sys.exit(10)
    if any(x["status"] == "failed" for x in docs):
        sys.exit(1)
    sys.exit(0)

if __name__ == "__main__":
    main()
