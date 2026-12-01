#!/usr/bin/env python3
"""Capture exact-document alternatives found by manual source research.

Candidates are evidence-linked in the manifest. A candidate is only mirrored if
its downloaded bytes pass the expected file signature. Original URL provenance
is retained and the original source record is updated, not replaced.
"""
import hashlib, json, re, sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

STATE=Path("data/ewtsp-linked-doc-mirror/checkpoint.json")
MANIFEST=Path("data/ewtsp-linked-doc-mirror/verified-alternative-sources.json")
EVENTS=Path("data/ewtsp-linked-doc-mirror/alternative-source-events.jsonl")
MAX_BYTES=100*1024*1024

def now(): return datetime.now(timezone.utc).isoformat()
def sha(b): return hashlib.sha256(b).hexdigest()
def valid(b,ext):
    if not b or b.lstrip()[:100].lower().startswith((b"<!doctype html",b"<html",b"<?xml")): return False
    if ext==".pdf": return b.startswith(b"%PDF-")
    if ext in (".docx",".xlsx",".pptx",".odt",".ods",".odp",".zip"): return b.startswith(b"PK\\x03\\x04")
    if ext==".doc": return b.startswith(b"\\xd0\\xcf\\x11\\xe0\\xa1\\xb1\\x1a\\xe1")
    if ext in (".xls",".ppt"): return b.startswith((b"\\xd0\\xcf\\x11\\xe0",b"PK\\x03\\x04"))
    if ext==".rtf": return b.lstrip().startswith(b"{\\\\rtf")
    return False

def download(url):
    req=Request(url,headers={"User-Agent":"WTSP-source-recovery/1.0 (research)","Accept":"*/*","Accept-Encoding":"identity"})
    with urlopen(req,timeout=60) as r:
        b=r.read(MAX_BYTES+1)
        if len(b)>MAX_BYTES: raise ValueError("file exceeds size limit")
        return b,{"http_status":r.status,"content_type":r.headers.get("Content-Type",""),"final_url":r.geturl(),"byte_count":len(b)}

def main():
    state=json.loads(STATE.read_text(encoding="utf-8"))
    manifest=json.loads(MANIFEST.read_text(encoding="utf-8"))
    docs=state["documents"]
    EVENTS.parent.mkdir(parents=True,exist_ok=True)
    for c in manifest["candidates"]:
        matches=[(i,d) for i,d in enumerate(docs) if d.get("url")==c["original_url"]]
        if len(matches)!=1:
            ev={"original_url":c["original_url"],"candidate_url":c["candidate_url"],"status":"source_record_match_error","match_count":len(matches),"utc":now()}
        else:
            idx,row=matches[0]
            try:
                data,meta=download(c["candidate_url"])
                if not valid(data,c["extension"]): raise ValueError("download does not match expected file signature")
                p=urlsplit(c["candidate_url"])
                host=re.sub(r"[^A-Za-z0-9._-]+","-",p.hostname or "unknown")
                name=Path(p.path).name or "document"
                dest=Path("eWTSP-files")/"recovered"/host/name
                if dest.exists() and sha(dest.read_bytes())!=sha(data):
                    dest=dest.with_name(dest.stem+"--alt-"+sha(c["original_url"].encode())[:10]+dest.suffix)
                dest.parent.mkdir(parents=True,exist_ok=True); dest.write_bytes(data)
                evidence={"candidate_url":c["candidate_url"],"identity":c["document_identity"],
                          "identity_evidence":c["identity_evidence"],"evidence_urls":c["evidence_urls"],
                          "byte_count":len(data),"sha256":sha(data),**meta}
                row["status"]="archived"
                row["path"]=dest.as_posix()
                row["alternative_source_capture"]=evidence
                ev={"index":idx,"original_url":c["original_url"],"source_references":row.get("source_references",[]),
                    "status":"archived_from_verified_alternative","path":dest.as_posix(),"utc":now(),**evidence}
            except Exception as e:
                ev={"index":idx,"original_url":c["original_url"],"candidate_url":c["candidate_url"],
                    "status":"candidate_failed","error_type":type(e).__name__,"error":str(e)[:500],"utc":now()}
        with EVENTS.open("a",encoding="utf-8") as f: f.write(json.dumps(ev,ensure_ascii=False)+"\\n")
        print(json.dumps(ev,ensure_ascii=False),flush=True)
    state["updated_utc"]=now()
    tmp=STATE.with_suffix(".json.tmp"); tmp.write_text(json.dumps(state,ensure_ascii=False,indent=2)+"\\n",encoding="utf-8"); tmp.replace(STATE)
    archived=sum(d.get("status")=="archived" for d in docs); failed=len(docs)-archived
    report=Path("docs/research-reports/ewtsp-linked-documents-mirror-status.md")
    text=report.read_text(encoding="utf-8")
    text=re.sub(r"(?m)^- Archived: .*?$",f"- Archived: {archived}",text)
    text=re.sub(r"(?m)^- Still unsuccessful: .*?$",f"- Still unsuccessful: {failed}",text)
    text=re.sub(r"(?m)^- Last updated \\(UTC\\): .*?$",f"- Last updated (UTC): {now()}",text)
    text += ("\\n\\n## Verified alternative-source captures\\n\\n"
      f"- Candidate sources tested: {len(manifest['candidates'])}\\n"
      f"- Total archived: {archived}; unresolved: {failed}\\n"
      "- Only source alternatives with matching document identity and valid file signatures are accepted; original source URLs remain canonical provenance.\\n"
      "- [Candidate manifest](../../data/ewtsp-linked-doc-mirror/verified-alternative-sources.json)\\n"
      "- [Alternative-source events](../../data/ewtsp-linked-doc-mirror/alternative-source-events.jsonl)\\n")
    report.write_text(text,encoding="utf-8")
    print(json.dumps({"archived":archived,"unresolved":failed}),flush=True)

if __name__=="__main__": main()
