#!/usr/bin/env python3
"""Second, broader Wayback recovery pass for unresolved eWTSP documents.

Searches CDX without a PDF-only MIME filter, across exact URL and conservative
scheme/www variants. Captures are sampled across the full archive timeline,
downloaded with TLS verification, signature-checked, and logged append-only.
Only currently unresolved source records are queued.
"""
import hashlib, json, os, re, sys, time
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, quote
from urllib.request import Request, urlopen

STATE = Path("data/ewtsp-linked-doc-mirror/checkpoint.json")
PASS = Path("data/ewtsp-linked-doc-mirror/wayback-v2-checkpoint.json")
EVENTS = Path("data/ewtsp-linked-doc-mirror/wayback-v2-events.jsonl")
REPORT = Path("docs/research-reports/ewtsp-linked-documents-mirror-status.md")
BATCH = max(1, min(int(os.getenv("EWTSP_RECOVERY_BATCH_SIZE", "5")), 10))
MAX_BYTES = 100 * 1024 * 1024
TIMEOUT = 45
CAPTURES_PER_VARIANT = 12

def now():
    return datetime.now(timezone.utc).isoformat()

def save(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(path)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def valid(data, ext):
    if not data or data.lstrip()[:100].lower().startswith((b"<!doctype html", b"<html", b"<?xml")):
        return False
    if ext == ".pdf": return data.startswith(b"%PDF-")
    if ext in (".docx", ".xlsx", ".pptx", ".odt", ".ods", ".odp", ".zip"): return data.startswith(b"PK\x03\x04")
    if ext == ".doc": return data.startswith(b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1")
    if ext in (".xls", ".ppt"): return data.startswith((b"\xd0\xcf\x11\xe0", b"PK\x03\x04"))
    if ext == ".rtf": return data.lstrip().startswith(b"{\\rtf")
    if ext == ".txt": return b"\x00" not in data[:4096]
    return False

def get(url, limit=MAX_BYTES):
    req = Request(url, headers={"User-Agent":"WTSP-archive-recovery/2.0 (research; contact via repository)",
        "Accept":"*/*", "Accept-Encoding":"identity", "Connection":"close"})
    with urlopen(req, timeout=TIMEOUT) as r:
        data = r.read(limit + 1)
        if len(data) > limit: raise ValueError("response exceeds size limit")
        return data, {"http_status":r.status, "content_type":r.headers.get("Content-Type",""),
                      "final_url":r.geturl(), "byte_count":len(data)}

def url_variants(url):
    p = urlsplit(url)
    hosts = [p.netloc]
    alt = p.netloc[4:] if p.netloc.startswith("www.") else "www." + p.netloc
    if alt not in hosts: hosts.append(alt)
    schemes = list(dict.fromkeys([p.scheme, "https" if p.scheme == "http" else "http"]))
    seen = set()
    for scheme in schemes:
        for host in hosts:
            u = urlunsplit((scheme, host, p.path, p.query, ""))
            if u not in seen:
                seen.add(u)
                yield u

def spaced_samples(rows, limit):
    # Preserve oldest and newest captures while sampling the full history.
    if len(rows) <= limit: return rows
    indexes = sorted(set(round(i * (len(rows)-1) / (limit-1)) for i in range(limit)))
    return [rows[i] for i in indexes]

def cdx_candidates(url):
    found, seen = [], set()
    for variant in url_variants(url):
        api = ("https://web.archive.org/cdx/search/cdx?url=" + quote(variant, safe="") +
               "&output=json&filter=statuscode:200&fl=timestamp,original,statuscode,mimetype,digest&collapse=digest")
        try:
            raw, _ = get(api, limit=8 * 1024 * 1024)
            rows = json.loads(raw.decode("utf-8"))
            if len(rows) < 2: continue
            captures = []
            expected = urlsplit(variant)
            for row in rows[1:]:
                if len(row) < 5: continue
                ts, original, status, mime, dgst = row[:5]
                op = urlsplit(original)
                # Prevent a host-wide or redirected unrelated file from being accepted.
                if op.path.rstrip("/") != expected.path.rstrip("/"): continue
                key = (ts, original, dgst)
                if key in seen: continue
                seen.add(key)
                captures.append({"timestamp":ts,"original":original,"mime":mime,"digest":dgst,"queried_url":variant})
            captures.sort(key=lambda x:x["timestamp"])
            for c in spaced_samples(captures, CAPTURES_PER_VARIANT):
                snap = "https://web.archive.org/web/" + c["timestamp"] + "id_/" + c["original"]
                found.append((snap, c))
        except Exception as e:
            found.append((None, {"queried_url":variant,"cdx_error":type(e).__name__+": "+str(e)[:300]}))
    # Newest first for faster likely recovery, but sampled older versions remain included.
    found.sort(key=lambda item: (item[1].get("timestamp",""), item[0] or ""), reverse=True)
    return found

def destination(url, data):
    p = urlsplit(url)
    host = re.sub(r"[^A-Za-z0-9._-]+", "-", p.hostname or "unknown")
    name = Path(p.path).name or "document"
    return Path("eWTSP-files") / "recovered" / host / name

def recover(row):
    url = row["url"]
    ext = row.get("extension", Path(urlsplit(url).path).suffix.lower())
    tried = []
    for snapshot, evidence in cdx_candidates(url):
        if snapshot is None:
            tried.append({"method":"wayback_cdx","status":"cdx_error",**evidence})
            continue
        attempt = {"url":snapshot,"method":"wayback_cdx","timestamp":evidence["timestamp"],
                   "archive_original":evidence["original"],"mime":evidence["mime"],
                   "digest":evidence["digest"],"queried_url":evidence["queried_url"]}
        try:
            data, meta = get(snapshot)
            attempt.update(meta)
            if valid(data, ext):
                path = destination(url, data)
                if path.exists() and digest(path.read_bytes()) != digest(data):
                    path = path.with_name(path.stem+"--"+hashlib.sha256(url.encode()).hexdigest()[:10]+path.suffix)
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(data)
                return {"status":"archived","path":path.as_posix(),"capture_url":snapshot,
                        "method":"wayback_cdx_all_mimetypes","archive_original":evidence["original"],
                        "timestamp":evidence["timestamp"],"mime":evidence["mime"],
                        "byte_count":len(data),"sha256":digest(data),"attempts":tried+[attempt]}
            attempt["rejected"]="downloaded bytes do not match expected document signature"
        except Exception as e:
            attempt["error_type"]=type(e).__name__
            attempt["error"]=str(e)[:400]
        tried.append(attempt)
    return {"status":"unresolved","attempts":tried}

def main():
    state = json.loads(STATE.read_text(encoding="utf-8"))
    docs = state["documents"]
    if not PASS.exists():
        queue = [i for i,d in enumerate(docs) if d.get("status") != "archived"]
        save(PASS, {"created_utc":now(),"queue":queue,"cursor":0,"total":len(queue),
                    "method":"CDX all MIME types; exact path; timeline sampling"})
    rec = json.loads(PASS.read_text(encoding="utf-8"))
    start = rec["cursor"]; end = min(start+BATCH, len(rec["queue"]))
    batch_events = []
    EVENTS.parent.mkdir(parents=True, exist_ok=True)
    for pos in range(start,end):
        idx = rec["queue"][pos]
        row = docs[idx]
        # Earlier recovery may have succeeded since queue creation; never overwrite it.
        if row.get("status") == "archived":
            result = {"status":"already_archived","attempts":[]}
        else:
            result = recover(row)
        ev = {"index":idx,"original_url":row["url"],
              "source_references":row.get("source_references",[]),"recovery_utc":now(),**result}
        batch_events.append(ev)
        if result["status"] == "archived":
            row.update({"status":"archived","path":result["path"],"recovery_result":result})
        elif result["status"] == "unresolved":
            row["wayback_v2_result"] = result
        with EVENTS.open("a",encoding="utf-8") as f:
            f.write(json.dumps(ev,ensure_ascii=False)+"\n")
        print(("RECOVERED " if result["status"]=="archived" else "CHECKED ")+
              json.dumps({"index":idx,"status":result["status"],"attempts":len(result.get("attempts",[]))}),flush=True)
    rec["cursor"]=end; rec["updated_utc"]=now()
    save(PASS,rec); save(STATE,state)
    archived=sum(d.get("status")=="archived" for d in docs)
    unresolved=len(docs)-archived
    report=REPORT.read_text(encoding="utf-8")
    report=re.sub(r"(?m)^- Archived: .*?$",f"- Archived: {archived}",report)
    report=re.sub(r"(?m)^- Still unsuccessful: .*?$",f"- Still unsuccessful: {unresolved}",report)
    report=re.sub(r"(?m)^- Last updated \(UTC\): .*?$",f"- Last updated (UTC): {now()}",report)
    report=report.split("## Fourth-pass Wayback recovery")[0].rstrip()
    report += ("\n\n## Fourth-pass Wayback recovery (all document MIME types)\n\n"
      f"- Queue: {len(rec['queue'])}; processed: {end}; remaining: {len(rec['queue'])-end}\n"
      f"- Total archived: {archived}; unresolved: {unresolved}\n"
      "- CDX queries do not restrict MIME type. Queries cover the original URL plus HTTP/HTTPS and www/non-www variants, retain only captures with the same URL path, and sample up to 12 captures across the available timeline per variant. Downloads are accepted only after extension-specific signature checks; TLS verification remains enabled.\n"
      "- [Fourth-pass checkpoint](../../data/ewtsp-linked-doc-mirror/wayback-v2-checkpoint.json)\n"
      "- [Fourth-pass events](../../data/ewtsp-linked-doc-mirror/wayback-v2-events.jsonl)\n")
    REPORT.write_text(report,encoding="utf-8")
    print("WAYBACK_V2_BATCH "+json.dumps({"processed":end-start,"archived":archived,
          "unresolved":unresolved,"remaining":len(rec["queue"])-end}),flush=True)
    sys.exit(10 if end<len(rec["queue"]) else 0)

if __name__=="__main__": main()

# Fourth-pass recovery implementation; see workflow recover-ewtsp-wayback-v2.yml.
