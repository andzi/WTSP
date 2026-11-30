#!/usr/bin/env python3
"""Evidence-preserving recovery of unresolved WTSP document URLs.

Tries conservative same-path URL variants, then exact-URL Internet Archive snapshots.
TLS verification is always enabled. A response is archived only when its bytes match
the expected document family; HTML/error pages are never counted as captures.
"""
import hashlib, json, os, re, sys, time
from datetime import datetime, timezone
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlsplit, urlunsplit, quote
from urllib.request import Request, urlopen

STATE = Path("data/ewtsp-linked-doc-mirror/checkpoint.json")
RECOVERY = Path("data/ewtsp-linked-doc-mirror/recovery-checkpoint.json")
EVENTS = Path("data/ewtsp-linked-doc-mirror/recovery-events.jsonl")
BATCH_ROOT = Path("data/source-captures/ewtsp-linked-documents-recovery")
REPORT = Path("docs/research-reports/ewtsp-linked-documents-mirror-status.md")
BATCH = max(1, min(int(os.getenv("EWTSP_RECOVERY_BATCH_SIZE", "5")), 10))
MAX_BYTES = 100 * 1024 * 1024
TIMEOUT = 45

def now():
    return datetime.now(timezone.utc).isoformat()

def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)

def dest_for(url):
    p = urlsplit(url)
    name = Path(p.path).name or "document"
    host = re.sub(r"[^A-Za-z0-9._-]+", "-", p.hostname or "unknown")
    return Path("eWTSP-files") / "recovered" / host / name

def valid(data, ext):
    if not data or data.lstrip()[:100].lower().startswith((b"<!doctype html", b"<html", b"<?xml")):
        return False
    if ext == ".pdf": return data.startswith(b"%PDF-")
    if ext in (".docx", ".xlsx", ".pptx", ".odt", ".ods", ".odp", ".zip"):
        return data.startswith(b"PK\x03\x04")
    if ext == ".doc": return data.startswith(b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1")
    if ext in (".xls", ".ppt"): return data.startswith((b"\xd0\xcf\x11\xe0", b"PK\x03\x04"))
    if ext == ".rtf": return data.lstrip().startswith(b"{\\rtf")
    if ext == ".txt": return b"\x00" not in data[:4096]
    return False

def get(url):
    req = Request(url, headers={
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36",
        "Accept": "application/pdf,application/octet-stream,application/zip,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.8", "Connection": "close"})
    with urlopen(req, timeout=TIMEOUT) as r:
        data = r.read(MAX_BYTES + 1)
        if len(data) > MAX_BYTES: return None, {"status":"too_large"}
        return data, {"http_status":r.status,"content_type":r.headers.get("Content-Type",""),
                      "final_url":r.geturl(),"byte_count":len(data)}

def variants(url):
    p = urlsplit(url)
    hosts = [p.netloc]
    if p.netloc.startswith("www."): hosts.append(p.netloc[4:])
    else: hosts.append("www." + p.netloc)
    schemes = [p.scheme, "https" if p.scheme == "http" else "http"]
    seen = set()
    for scheme in schemes:
        for host in hosts:
            u = urlunsplit((scheme, host, p.path, p.query, ""))
            if u not in seen: seen.add(u); yield u, "same_path_variant"
    if p.query:
        for scheme in schemes:
            for host in hosts:
                u = urlunsplit((scheme, host, p.path, "", ""))
                if u not in seen: seen.add(u); yield u, "query_removed"

def wayback(url):
    api = "https://web.archive.org/cdx/search/cdx?url=" + quote(url, safe="") + "&output=json&filter=statuscode:200&filter=mimetype:application/pdf&fl=timestamp,original,statuscode,mimetype,digest&collapse=digest"
    try:
        data, _ = get(api)
        rows = json.loads(data.decode("utf-8"))
        if len(rows) < 2: return []
        return [("https://web.archive.org/web/" + row[0] + "id_/" + url, "wayback:" + row[0]) for row in rows[1:]][-5:][::-1]
    except Exception as e:
        return []

def recover(row):
    ext = row.get("extension", Path(urlsplit(row["url"]).path).suffix.lower())
    candidates = list(variants(row["url"]))
    candidates += wayback(row["url"])
    tried = []
    for candidate, method in candidates:
        try:
            data, meta = get(candidate)
            tried.append({"url":candidate,"method":method,**meta})
            if valid(data, ext):
                path = dest_for(row["url"])
                if path.exists() and hashlib.sha256(path.read_bytes()).hexdigest() != hashlib.sha256(data).hexdigest():
                    path = path.with_name(path.stem + "--" + hashlib.sha256(row["url"].encode()).hexdigest()[:10] + path.suffix)
                path.parent.mkdir(parents=True, exist_ok=True); path.write_bytes(data)
                return {"status":"archived","path":path.as_posix(),"capture_url":candidate,"method":method,
                        "byte_count":len(data),"sha256":hashlib.sha256(data).hexdigest(),"attempts":tried}
        except Exception as e:
            tried.append({"url":candidate,"method":method,"error_type":type(e).__name__,"error":str(e)[:500]})
    return {"status":"unresolved","attempts":tried}

def main():
    state = json.loads(STATE.read_text(encoding="utf-8"))
    docs = state["documents"]
    if not RECOVERY.exists():
        queue = [i for i,d in enumerate(docs) if d.get("status") != "archived"]
        write_json(RECOVERY, {"created_utc":now(),"queue":queue,"cursor":0,"total":len(queue)})
    rec = json.loads(RECOVERY.read_text(encoding="utf-8"))
    start = rec["cursor"]; end = min(start+BATCH, len(rec["queue"]))
    batch_id = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    batch = {"batch_id":batch_id,"started_utc":now(),"cursor_start":start,"cursor_end":end,"results":[]}
    EVENTS.parent.mkdir(parents=True, exist_ok=True)
    for pos in range(start,end):
        idx = rec["queue"][pos]; row = docs[idx]
        result = recover(row)
        ev = {"index":idx,"original_url":row["url"],"source_references":row.get("source_references",[]),"recovery_utc":now(),**result}
        if result["status"] == "archived":
            row.update({"status":"archived","path":result["path"],"recovery_result":result})
        else:
            row["recovery_result"] = result
        batch["results"].append(ev)
        with EVENTS.open("a",encoding="utf-8") as f: f.write(json.dumps(ev,ensure_ascii=False)+"\n")
        print(("RECOVERED " if result["status"]=="archived" else "UNRESOLVED ")+json.dumps({"index":idx,"url":row["url"],"status":result["status"],"method":result.get("method")}),flush=True)
    rec["cursor"] = end; rec["updated_utc"] = now()
    batch["completed_utc"] = now(); batch["remaining"] = len(rec["queue"])-end
    write_json(RECOVERY,rec); write_json(BATCH_ROOT/batch_id/"batch-manifest.json",batch)
    state["updated_utc"] = now(); write_json(STATE,state)
    archived = sum(d.get("status")=="archived" for d in docs)
    failed = sum(d.get("status")!="archived" for d in docs)
    report = REPORT.read_text(encoding="utf-8")
    report = re.sub(r"(?m)^- Archived: .*?$",f"- Archived: {archived}",report)
    report = re.sub(r"(?m)^- Still unsuccessful: .*?$",f"- Still unsuccessful: {failed}",report)
    report = re.sub(r"(?m)^- Last updated \(UTC\): .*?$",f"- Last updated (UTC): {now()}",report)
    section = "\n## Third-pass recovery (original URL variants and Internet Archive)\n\n"
    section += f"- Recovery queue: {len(rec['queue'])}; processed: {end}; remaining: {len(rec['queue'])-end}\n"
    section += f"- Archived after recovery: {archived}; unresolved: {failed}\n"
    section += "- Candidate captures are accepted only when the downloaded bytes match the source extension's document signature. TLS verification remains enabled. Original source URLs and all attempted candidates are retained in the checkpoint and event log.\n"
    section += "- [Recovery checkpoint](../../data/ewtsp-linked-doc-mirror/recovery-checkpoint.json)\n"
    section += "- [Recovery events](../../data/ewtsp-linked-doc-mirror/recovery-events.jsonl)\n"
    report = report.split("## Third-pass recovery")[0].rstrip() + section
    REPORT.write_text(report,encoding="utf-8")
    print("RECOVERY_BATCH "+json.dumps({"processed":end-start,"archived":archived,"unresolved":failed,"remaining":len(rec["queue"])-end}),flush=True)
    sys.exit(10 if end < len(rec["queue"]) else 0)

if __name__ == "__main__": main()
