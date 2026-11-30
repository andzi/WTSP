#!/usr/bin/env python3
"""Second-pass retry of failed WTSP linked documents; TLS verification remains enabled."""
import hashlib, json, os, re, sys, time
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen

STATE = Path("data/ewtsp-linked-doc-mirror/checkpoint.json")
RETRY_STATE = Path("data/ewtsp-linked-doc-mirror/retry-checkpoint.json")
RETRY_EVENTS = Path("data/ewtsp-linked-doc-mirror/retry-events.jsonl")
BATCH_ROOT = Path("data/source-captures/ewtsp-linked-documents-retry")
REPORT = Path("docs/research-reports/ewtsp-linked-documents-mirror-status.md")
MAX_BATCH = max(1, min(int(os.getenv("EWTSP_RETRY_BATCH_SIZE", "10")), 20))
MAX_BYTES = int(os.getenv("EWTSP_DOC_MAX_BYTES", str(100 * 1024 * 1024)))
TIMEOUT = int(os.getenv("EWTSP_DOC_TIMEOUT", "45"))

def now():
    return datetime.now(timezone.utc).isoformat()

def write_json(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)

def output_path(url):
    p = urlsplit(url)
    parts = [re.sub(r"[^A-Za-z0-9._-]+", "-", unquote(x)).strip(".-") or "_" for x in p.path.split("/") if x]
    host = re.sub(r"[^A-Za-z0-9._-]+", "-", p.hostname or "unknown-host")
    marker = "/php/nakagawa/TRIZ/eTRIZ/eWTSP/"
    decoded = unquote(p.path)
    if host.endswith("osaka-gu.ac.jp") and marker in decoded:
        tail = decoded.split(marker, 1)[1]
        parts = [re.sub(r"[^A-Za-z0-9._-]+", "-", x).strip(".-") or "_" for x in tail.split("/") if x]
        return Path("eWTSP-files") / Path(*parts)
    return Path("eWTSP-files") / "external" / host / Path(*parts)

def attempt(url):
    headers = {
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36",
        "Accept": "application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/zip,application/octet-stream,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.8",
        "Connection": "close",
    }
    last = None
    for n in range(1, 3):
        try:
            req = Request(url, headers=headers)
            with urlopen(req, timeout=TIMEOUT) as r:
                body = r.read(MAX_BYTES + 1)
                if len(body) > MAX_BYTES:
                    return None, {"status":"response_too_large","http_status":r.status,"attempts":n}
                ctype = r.headers.get("Content-Type", "")
                if "text/html" in ctype.lower() or body.lstrip()[:100].lower().startswith((b"<!doctype html", b"<html")):
                    return None, {"status":"unexpected_html_response","http_status":r.status,"content_type":ctype,"final_url":r.geturl(),"attempts":n}
                return body, {"status":"archived","http_status":r.status,"content_type":ctype,"final_url":r.geturl(),
                              "last_modified":r.headers.get("Last-Modified"),"etag":r.headers.get("ETag"),
                              "byte_count":len(body),"sha256":hashlib.sha256(body).hexdigest(),"attempts":n}
        except HTTPError as e:
            last={"error_type":"HTTPError","http_status":e.code,"error":str(e)}
            if e.code not in (408,425,429,500,502,503,504): break
        except Exception as e:
            last={"error_type":type(e).__name__,"error":str(e)}
        if n < 2: time.sleep(3)
    return None, {"status":"failed","attempts":2,**(last or {"error":"unknown"})}

def main():
    state=json.loads(STATE.read_text(encoding="utf-8"))
    docs=state["documents"]
    if not RETRY_STATE.exists():
        queue=[i for i,d in enumerate(docs) if d.get("status")=="failed"]
        write_json(RETRY_STATE,{"created_utc":now(),"queue":queue,"cursor":0,"total":len(queue)})
    retry=json.loads(RETRY_STATE.read_text(encoding="utf-8"))
    queue=retry["queue"]; start=retry["cursor"]; end=min(start+MAX_BATCH,len(queue))
    batch_id=datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    batch={"batch_id":batch_id,"started_utc":now(),"queue_cursor_start":start,"queue_cursor_end":end,"results":[]}
    RETRY_EVENTS.parent.mkdir(parents=True,exist_ok=True)
    for pos in range(start,end):
        idx=queue[pos]; row=docs[idx]
        body,info=attempt(row["url"])
        ev={"index":idx,"url":row["url"],"retry_utc":now(),**info}
        if body is not None:
            dest=output_path(row["url"])
            if dest.exists() and hashlib.sha256(dest.read_bytes()).hexdigest()!=info["sha256"]:
                dest=dest.with_name(dest.stem+"--"+hashlib.sha256(row["url"].encode()).hexdigest()[:10]+dest.suffix)
            dest.parent.mkdir(parents=True,exist_ok=True); dest.write_bytes(body)
            row.update({"status":"archived","path":dest.as_posix(),"retry_result":info})
            ev["path"]=dest.as_posix()
        else:
            row["retry_failure"]=info
        batch["results"].append(ev)
        with RETRY_EVENTS.open("a",encoding="utf-8") as f: f.write(json.dumps(ev,ensure_ascii=False)+"\n")
        print(("RETRY_OK " if body is not None else "RETRY_FAILED ")+json.dumps(ev,ensure_ascii=False),flush=True)
    retry["cursor"]=end; retry["updated_utc"]=now()
    batch["completed_utc"]=now(); batch["remaining"]=len(queue)-end
    write_json(RETRY_STATE,retry)
    write_json(BATCH_ROOT/batch_id/"batch-manifest.json",batch)
    state["updated_utc"]=now()
    write_json(STATE,state)
    archived=sum(d.get("status")=="archived" for d in docs)
    failed=sum(d.get("status")=="failed" for d in docs)
    lines=[
      "# eWTSP linked non-HTML document mirror — status","",
      "**Scope:** Recognized non-HTML document links found in the 83-page eWTSP HTML mirror; no third-party website crawling.","",
      f"- HTML files scanned: {state.get('html_pages_scanned',0)}",
      f"- Document-link occurrences: {state.get('document_link_occurrences',0)}",
      f"- Globally unique document URLs: {len(docs)}",
      f"- Archived: {archived}",
      f"- Still unsuccessful: {failed}",
      f"- Pending first-pass downloads: {sum(d.get('status')=='pending' for d in docs)}",
      f"- Second-pass retry queue: {len(queue)}; processed: {end}; remaining: {len(queue)-end}",
      f"- Last updated (UTC): {now()}","",
      "| Source country / group | Unique document URLs | Archived | Failed | Pending |","|---|---:|---:|---:|---:|"
    ]
    stats={}
    for d in docs:
      code=d.get("primary_country_code","?")
      s=stats.setdefault(code,{"found":0,"archived":0,"failed":0,"pending":0})
      s["found"]+=1; s[d.get("status","pending")]+=1
    labels={}
    for d in docs:
      for ref in d.get("source_references",[]):
        labels.setdefault(ref["country_code"],ref["country"])
    for code in sorted(stats):
      s=stats[code]; lines.append(f"| {labels.get(code,code)} | {s['found']} | {s['archived']} | {s['failed']} | {s['pending']} |")
    lines += ["","## Capture records","","- [Discovered URL inventory](../../data/ewtsp-linked-doc-mirror/discovered-documents.json)",
      "- [First-pass checkpoint](../../data/ewtsp-linked-doc-mirror/checkpoint.json)",
      "- [First-pass capture events](../../data/ewtsp-linked-doc-mirror/capture-events.jsonl)",
      "- [Second-pass retry checkpoint](../../data/ewtsp-linked-doc-mirror/retry-checkpoint.json)",
      "- [Second-pass retry events](../../data/ewtsp-linked-doc-mirror/retry-events.jsonl)",
      "- [Archived files](../../eWTSP-files/)","",
      "Retry requests used a browser-style User-Agent and document-oriented Accept headers. TLS certificate verification remained enabled. HTTP errors, timeouts, DNS errors, and HTML landing pages are not treated as archived documents."]
    REPORT.write_text("\n".join(lines)+"\n",encoding="utf-8")
    print("RETRY_BATCH "+json.dumps({"processed":end-start,"archived":sum(x.get("status")=="archived" for x in batch["results"]),"remaining":len(queue)-end}),flush=True)
    sys.exit(10 if end<len(queue) else 0)

if __name__=="__main__": main()
