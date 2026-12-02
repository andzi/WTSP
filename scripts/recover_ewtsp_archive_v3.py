#!/usr/bin/env python3
"""Fifth-pass recovery from independent web archives: Common Crawl + Arquivo.pt."""
import gzip, hashlib, json, os, re, sys, time
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote, urlsplit, urlunsplit
from urllib.request import Request, urlopen

STATE=Path("data/ewtsp-linked-doc-mirror/checkpoint.json")
PASS=Path("data/ewtsp-linked-doc-mirror/archive-v3-checkpoint.json")
EVENTS=Path("data/ewtsp-linked-doc-mirror/archive-v3-events.jsonl")
REPORT=Path("docs/research-reports/ewtsp-linked-documents-mirror-status.md")
BATCH=max(1,min(int(os.getenv("EWTSP_RECOVERY_BATCH_SIZE","1")),10))
MAX_BYTES=100*1024*1024
UA="WTSP-archive-recovery/3.0 (https://github.com/andzi/WTSP)"

def now(): return datetime.now(timezone.utc).isoformat()
def sha(b): return hashlib.sha256(b).hexdigest()
def req(url,headers=None,limit=MAX_BYTES):
    h={"User-Agent":UA,"Accept":"*/*","Accept-Encoding":"identity","Connection":"close"}
    if headers: h.update(headers)
    with urlopen(Request(url,headers=h),timeout=18) as r:
        b=r.read(limit+1)
        if len(b)>limit: raise ValueError("response exceeds size limit")
        return b,{"http_status":r.status,"content_type":r.headers.get("Content-Type",""),"final_url":r.geturl()}
def valid(b,e):
    if not b or b.lstrip()[:100].lower().startswith((b"<!doctype html",b"<html",b"<?xml")): return False
    if e==".pdf": return b.startswith(b"%PDF-")
    if e in (".docx",".xlsx",".pptx",".odt",".ods",".odp",".zip"): return b.startswith(b"PK\x03\x04")
    if e==".doc": return b.startswith(b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1")
    if e in (".xls",".ppt"): return b.startswith((b"\xd0\xcf\x11\xe0",b"PK\x03\x04"))
    if e==".rtf": return b.lstrip().startswith(b"{\\rtf")
    if e==".txt": return b"\x00" not in b[:4096]
    return False
def variants(url):
    p=urlsplit(url); hosts=[p.netloc]
    alt=p.netloc[4:] if p.netloc.startswith("www.") else "www."+p.netloc
    if alt not in hosts: hosts.append(alt)
    seen=set()
    for scheme in dict.fromkeys([p.scheme,"https" if p.scheme=="http" else "http"]):
        for host in hosts:
            u=urlunsplit((scheme,host,p.path,p.query,""))
            if u not in seen: seen.add(u); yield u
def cc_indexes():
    raw,_=req("https://index.commoncrawl.org/collinfo.json",limit=4*1024*1024)
    byyear={}
    for r in json.loads(raw.decode()):
        m=re.match(r"CC-MAIN-(\d{4})-(\d+)",r.get("id",""))
        if m:
            y=int(m.group(1)); ident=r["id"]
            if y not in byyear or ident>byyear[y]: byyear[y]=ident
    return [byyear[y] for y in [2026,2025,2024,2023,2022,2021,2020,2019,2018,2017] if y in byyear]
def warc_payload(raw):
    try: raw=gzip.decompress(raw)
    except Exception: pass
    parts=raw.split(b"\r\n\r\n",2)
    if len(parts)<3 or b"WARC/1." not in parts[0][:100]: raise ValueError("invalid WARC response")
    if b"warc-truncated" in parts[0].lower(): raise ValueError("WARC record truncated by crawler (V_1: never store partial documents)")
    if not parts[1].startswith(b"HTTP/") or not re.search(br"HTTP/\d(?:\.\d)?\s+200\b",parts[1][:100]):
        raise ValueError("archived HTTP response is not 200")
    return parts[2]
def cc_get(url,index):
    api="https://index.commoncrawl.org/"+index+"-index?url="+quote(url,safe="")+"&output=json&filter=status:200"
    raw,_=req(api,limit=8*1024*1024)
    rows=[]
    for line in raw.decode("utf-8","replace").splitlines():
        try: rows.append(json.loads(line))
        except Exception: pass
    p=urlsplit(url); rows=[r for r in rows if urlsplit(r.get("url","")).path.rstrip("/") == p.path.rstrip("/") and urlsplit(r.get("url","")).query == p.query and r.get("filename") and r.get("offset") and r.get("length")]
    rows.sort(key=lambda r:r.get("timestamp",""),reverse=True)
    for r in rows[:3]:
        start=int(r["offset"]); length=int(r["length"])
        raw,meta=req("https://data.commoncrawl.org/"+r["filename"],{"Range":f"bytes={start}-{start+length-1}"},limit=max(length+1024,2*1024*1024))
        payload=warc_payload(raw)
        return payload,{"archive":"Common Crawl","index":index,"timestamp":r.get("timestamp"),"archive_original":r.get("url"),"mime":r.get("mime"),"warc_filename":r["filename"],"warc_offset":start,"warc_length":length,"warc_fetch":meta}
    return None,{"archive":"Common Crawl","index":index,"result":"no_exact_capture"}
def arquivo_get(url,ext):
    api="https://arquivo.pt/wayback/cdx?url="+quote(url,safe="")+"&matchType=exact&output=json&filter=statuscode:200&limit=1000"
    raw,_=req(api,limit=8*1024*1024); rows=[]
    for line in raw.decode("utf-8","replace").splitlines():
        try: rows.append(json.loads(line))
        except Exception: pass
    p=urlsplit(url); rows=[r for r in rows if r.get("timestamp") and urlsplit(r.get("original",r.get("url",""))).path.rstrip("/") == p.path.rstrip("/") and urlsplit(r.get("original",r.get("url",""))).query == p.query]
    rows.sort(key=lambda r:r.get("timestamp",""),reverse=True)
    for r in rows[:5]:
        original=r.get("original",r.get("url"))
        snap="https://arquivo.pt/wayback/"+r["timestamp"]+"id_/"+original
        data,meta=req(snap)
        if valid(data,ext): return data,{"archive":"Arquivo.pt","timestamp":r["timestamp"],"archive_original":original,"mime":r.get("mimetype"),"capture_url":snap,"download":meta}
    return None,{"archive":"Arquivo.pt","result":"no_valid_capture","capture_count":len(rows)}
def store(row,data,info,method):
    p=urlsplit(row["url"]); host=re.sub(r"[^A-Za-z0-9._-]+","-",p.hostname or "unknown"); name=Path(p.path).name or "document"
    dest=Path("eWTSP-files")/"recovered"/host/name
    if dest.exists() and sha(dest.read_bytes())!=sha(data): dest=dest.with_name(dest.stem+"--archive-"+sha(row["url"].encode())[:10]+dest.suffix)
    dest.parent.mkdir(parents=True,exist_ok=True); dest.write_bytes(data)
    row.update({"status":"archived","path":dest.as_posix(),"archive_v3_capture":{"method":method,"byte_count":len(data),"sha256":sha(data),**info}})
    return dest
def recover(row,indexes):
    """Bounded parallel archive lookup; recent indexes first, older indexes as fallback."""
    url=row["url"]; ext=row.get("extension",Path(urlsplit(url).path).suffix.lower())
    candidates=list(variants(url)); checked=[]; errors=[]
    def attempt(kind,u,idx=None):
        if kind=="arquivo": return arquivo_get(u,ext)
        return cc_get(u,idx)
    def run_phase(tasks):
        with ThreadPoolExecutor(max_workers=10) as pool:
            future_map={pool.submit(attempt,*task):task for task in tasks}
            for future in as_completed(future_map):
                task=future_map[future]
                try:
                    b,info=future.result()
                    checked.append(info)
                    if b and valid(b,ext):
                        for pending in future_map:
                            if pending is not future: pending.cancel()
                        return b,info
                except Exception as e:
                    errors.append({"archive":"Arquivo.pt" if task[0]=="arquivo" else "Common Crawl",
                                   "url":task[1],"index":task[2] if len(task)>2 else None,
                                   "error_type":type(e).__name__,"error":str(e)[:300]})
        return None,None
    # Fast first pass: Arquivo.pt plus four newest Common Crawl indexes.
    recent=indexes[:4]
    tasks=[("arquivo",u) for u in candidates]
    tasks += [("cc",u,idx) for u in candidates for idx in recent]
    b,info=run_phase(tasks)
    if b:
        method="arquivo_pt" if info.get("archive")=="Arquivo.pt" else "common_crawl"
        dest=store(row,b,info,method)
        return {"status":"archived","path":dest.as_posix(),"method":method,"checks":checked,"errors":errors}
    # Older captures: original exact URL only, avoiding redundant host/scheme permutations.
    tasks=[("cc",url,idx) for idx in indexes[4:]]
    b,info=run_phase(tasks)
    if b:
        dest=store(row,b,info,"common_crawl")
        return {"status":"archived","path":dest.as_posix(),"method":"common_crawl","checks":checked,"errors":errors}
    return {"status":"unresolved","checks":checked,"errors":errors}

def save(path,obj):
    path.parent.mkdir(parents=True,exist_ok=True); tmp=path.with_suffix(path.suffix+".tmp")
    tmp.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+"\n",encoding="utf-8"); tmp.replace(path)
def main():
    state=json.loads(STATE.read_text(encoding="utf-8")); docs=state["documents"]
    if not PASS.exists():
        indexes=cc_indexes(); queue=[i for i,d in enumerate(docs) if d.get("status")!="archived"]
        save(PASS,{"created_utc":now(),"queue":queue,"cursor":0,"total":len(queue),"commoncrawl_indexes":indexes})
    rec=json.loads(PASS.read_text(encoding="utf-8")); indexes=rec["commoncrawl_indexes"]
    start=rec["cursor"]; end=min(start+BATCH,len(rec["queue"])); EVENTS.parent.mkdir(parents=True,exist_ok=True)
    for pos in range(start,end):
        idx=rec["queue"][pos]; row=docs[idx]
        result={"status":"already_archived","checks":[],"errors":[]} if row.get("status")=="archived" else recover(row,indexes)
        ev={"index":idx,"original_url":row["url"],"source_references":row.get("source_references",[]),"utc":now(),**result}
        with EVENTS.open("a",encoding="utf-8") as f: f.write(json.dumps(ev,ensure_ascii=False)+"\n")
        print(json.dumps({"index":idx,"status":result["status"],"method":result.get("method"),"checks":len(result.get("checks",[])),"errors":len(result.get("errors",[]))}),flush=True)
    rec["cursor"]=end; rec["updated_utc"]=now(); save(PASS,rec); state["updated_utc"]=now(); save(STATE,state)
    archived=sum(d.get("status")=="archived" for d in docs); unresolved=len(docs)-archived
    text=REPORT.read_text(encoding="utf-8")
    text=re.sub(r"(?m)^- Archived: .*?$",f"- Archived: {archived}",text); text=re.sub(r"(?m)^- Still unsuccessful: .*?$",f"- Still unsuccessful: {unresolved}",text)
    text=re.sub(r"(?m)^- Last updated \(UTC\): .*?$",f"- Last updated (UTC): {now()}",text)
    text=text.split("## Fifth-pass independent archive search")[0].rstrip()
    text+=("\n\n## Fifth-pass independent archive search\n\n"+f"- Queue: {len(rec['queue'])}; processed: {end}; remaining: {len(rec['queue'])-end}\n"+f"- Total archived: {archived}; unresolved: {unresolved}\n"+"- Sources: Arquivo.pt CDX and Common Crawl URL indexes, without a PDF-only MIME filter. Exact source path/query matching and file-signature validation are required. Empty indexes and connection errors are separately logged.\n"+"- [Checkpoint](../../data/ewtsp-linked-doc-mirror/archive-v3-checkpoint.json)\n"+"- [Events](../../data/ewtsp-linked-doc-mirror/archive-v3-events.jsonl)\n")
    REPORT.write_text(text,encoding="utf-8")
    print(json.dumps({"processed":end-start,"archived":archived,"unresolved":unresolved,"remaining":len(rec["queue"])-end}),flush=True)
    sys.exit(10 if end<len(rec["queue"]) else 0)
if __name__=="__main__": main()

# Trigger the independent-archive recovery workflow after workflow registration.
