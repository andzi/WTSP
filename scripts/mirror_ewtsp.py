#!/usr/bin/env python3
"""Path-faithful eWTSP branch mirror with checkpointed acquisition and link verification."""
import hashlib,json,os,re,sys
from collections import deque
from datetime import datetime,timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin,urlsplit,urlunsplit,unquote,quote
from urllib.request import Request,urlopen
import xml.etree.ElementTree as ET
from wtsp_validate_V_1 import classify_bytes_V_1  # V_1
ROOT="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/"
SITEMAP="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/sitemap.xml"
OUT=Path("eWTSP"); STATE=Path("data/ewtsp-mirror/checkpoint.json")
REPORT=Path("docs/research-reports/ewtsp-mirror-verification-2026-11-29.md")
BATCH=max(1,min(int(os.getenv("EWTSP_BATCH_SIZE","30")),100)); MAX=100*1024*1024
EXT={".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".zip",".7z",".rar",".jpg",".jpeg",".png",".gif",".svg",".webp",".bmp",".tif",".tiff",".ico",".mp4",".mov",".mp3",".wav",".avi",".m4v",".css",".js"}
def nk_V_1(u):
 """V_1: http/https and www-insensitive key (records mix schemes; strict compare produced 309 false 'unresolved' links)."""
 p=urlsplit(u or ""); h=p.netloc.lower()
 return (h[4:] if h.startswith("www.") else h)+p.path+("?"+p.query if p.query else "")
def lfs_size_V_3(p):
 """V_3: real size recorded inside a Git LFS pointer (CI checks out pointers, not content)."""
 b=p.read_bytes()[:300]
 m=re.search(rb"\nsize (\d+)",b) if b.startswith(b"version https://git-lfs") else None
 return int(m.group(1)) if m else None
def drop_fallback_records_V_3(s):
 """V_3: records whose bytes are the generic fallback page (saved as .mp4 etc. before validation existed) are not captures."""
 n=0
 for u,r in list(s["records"].items()):
  if r.get("sha256") in FALLBACK_SHA256_V_1:
   Path(r["path"]).unlink(missing_ok=True); del s["records"][u]; n+=1
   s["done"]=[x for x in s.get("done",[]) if x!=u]
   s.setdefault("source_unavailable_V_1",[]).append({"url":u,"error":"invalid_capture_V_1 soft_fallback: server returned generic page for missing URL (V_3 cleanup)"})
 return n
def in_scope_V_1(u):return own_V_1(u) or INCLUDE_EXTERNAL_V_1
def route_failure_V_1(s,row):
 """V_1: out-of-scope failures never block or get retried; source-side HTML-for-file is reported separately."""
 u=row["url"]
 if not (own_V_1(u) or branch(u) or INCLUDE_EXTERNAL_V_1):s.setdefault("external_failures_V_1",[]).append(row)
 elif "html_masquerade" in row["error"] or "soft_404" in row["error"]:s.setdefault("source_unavailable_V_1",[]).append(row)
 else:s["failures"].append(row)
def own_V_1(u):
 """V_1 scope: only Toru Nakagawa's material (osaka-gu hosts under /php/nakagawa/). Third-party links are out of scope."""
 p=urlsplit(u); return p.netloc.lower() in {"www.osaka-gu.ac.jp","osaka-gu.ac.jp","www.ogjc.osaka-gu.ac.jp","ogjc.osaka-gu.ac.jp"} and p.path.startswith("/php/nakagawa/")
INCLUDE_EXTERNAL_V_1=os.getenv("WTSP_INCLUDE_EXTERNAL")=="1"  # V_1: opt-in only, separate from project scope
FALLBACK_SHA256_V_1={"2adba29baf9c71986eb380d565682f74a9ef6aaa1eeb496161c8ce031ba7196e"}  # V_1: server answers HTTP 200 with this page for non-existent URLs
SKIP=("mailto:","javascript:","data:","tel:","#")
class Links(HTMLParser):
 def __init__(self): super().__init__(); self.items=[]
 def handle_starttag(self,t,attrs):
  for k,v in attrs:
   if k and v and k.lower() in {"href","src","data","poster"}: self.items.append(v.strip())
def norm(u):
 p=urlsplit(u.strip())
 if p.scheme.lower() not in ("http","https") or not p.netloc:return None
 raw_path=re.sub(r"%(?![0-9A-Fa-f]{2})","%25",p.path or "/")
 raw_query=re.sub(r"%(?![0-9A-Fa-f]{2})","%25",p.query)
 path=quote(raw_path,safe="/%:@!$&'()*+,;=-._~")
 query=quote(raw_query,safe="=&?/:@!$'()*+,;%-._~")
 return urlunsplit((p.scheme.lower(),p.netloc.lower(),path,query,""))
def branch(u):
 p=urlsplit(u); return p.netloc.lower() in {"www.osaka-gu.ac.jp","osaka-gu.ac.jp"} and p.path.startswith(urlsplit(ROOT).path)
def asset(u,ct=""):
 return Path(unquote(urlsplit(u).path)).suffix.lower() in EXT or any(x in ct.lower() for x in ("application/pdf","officedocument","msword","image/","audio/","video/","application/zip"))
def local(u,ct=""):
 p=urlsplit(u); path=unquote(p.path)
 if branch(u):
  rel=path[len(urlsplit(ROOT).path):] or "index.html"
  if rel.endswith("/"):rel+="index.html"
  out=OUT/rel
 else:
  rel=path.lstrip("/") or "index"
  if not Path(rel).suffix:rel+=".html" if "html" in ct.lower() else ".bin"
  out=OUT/"_linked-assets"/p.netloc.lower()/rel
 if p.query:out=out.with_name(out.stem+"__q_"+hashlib.sha256(p.query.encode()).hexdigest()[:10]+out.suffix)
 if OUT.resolve() not in out.resolve().parents:raise ValueError("unsafe path")
 return out
def get(u):
 req=Request(u,headers={"User-Agent":"WTSP-eWTSP-Mirror/1.0"})
 with urlopen(req,timeout=45) as r:
  b=r.read(MAX+1)
  if len(b)>MAX:raise ValueError("response >100MiB")
  return b,{"final":r.geturl(),"status":r.status,"type":r.headers.get("Content-Type",""),"last_modified":r.headers.get("Last-Modified"),"etag":r.headers.get("ETag")}
def sitemap():
 b,_=get(SITEMAP); root=ET.fromstring(b); out=set()
 for x in root.iter():
  if x.tag.split("}")[-1]=="loc" and x.text:
   u=norm(x.text.strip())
   if u and branch(u):out.add(u)
 return sorted(out)
def save(s):
 STATE.parent.mkdir(parents=True,exist_ok=True); t=STATE.with_suffix(".tmp")
 t.write_text(json.dumps(s,ensure_ascii=False,indent=2)+"\n",encoding="utf-8");t.replace(STATE)
def rewrite(path,source,mapping):
 try: text=path.read_bytes().decode("latin-1")  # V_1: lossless for any encoding; URLs are ASCII
 except Exception:return 0
 n=0; pat=re.compile(r'(?is)(\b(?:href|src|data|poster)\s*=\s*)(["\'])(.*?)\2')
 def sub(m):
  nonlocal n
  v=m.group(3).strip()
  if not v or v.lower().startswith(SKIP):return m.group(0)
  u=norm(urljoin(source,v)); target=mapping.get(nk_V_1(u))  # V_1
  if not target:return m.group(0)
  rel=os.path.relpath(target.as_posix(),path.parent.as_posix()).replace(os.sep,"/")
  q=urlsplit(v)
  if q.query:rel+="?"+q.query
  if q.fragment:rel+="#"+q.fragment
  n+=1;return m.group(1)+m.group(2)+quote(rel,safe="/%:@!$&'()*+,;=-._~?#")+m.group(2)
 updated=pat.sub(sub,text)
 if updated!=text:path.write_bytes(updated.encode("latin-1"))  # V_1
 return n
def main():
 site_urls=sitemap(); anchors=[ROOT+"index.html",ROOT+"eWTSP-index.html",ROOT+"eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-Catalog-TopPage.html"]; seeds=sorted(set(site_urls+anchors)); s=json.loads(STATE.read_text()) if STATE.exists() else {"root":ROOT,"queue":seeds,"queued":seeds,"done":[],"records":{},"failures":[]}
 if s["root"]!=ROOT:raise RuntimeError("scope mismatch")
 old_failures=s.get("failures",[]); normalized_failures=[]; changed_urls=False
 for row in old_failures:
  old=row.get("url"); new=norm(old) if old else old
  if new!=old:changed_urls=True
  if new:row["url"]=new
  normalized_failures.append(row)
 drop_fallback_records_V_3(s)  # V_3
 s["failures"]=[]
 for row in normalized_failures:route_failure_V_1(s,row)  # V_1: one-time migration of old failures into scope buckets
 s["queue"]=[norm(x) or x for x in s.get("queue",[])]
 s["queued"]=sorted(set(norm(x) or x for x in s.get("queued",[])))
 s["done"]=sorted(set(norm(x) or x for x in s.get("done",[])))
 if changed_urls:s["failure_retry_passes"]=0
 for u in seeds:
  if u not in s["queued"] and u not in s["done"]:s["queue"].append(u);s["queued"].append(u)
 q=deque(s["queue"]);queued=set(s["queued"]);done=set(s["done"]);processed=0
 while q and processed<BATCH:
  u=q.popleft()
  if u in done:continue
  processed+=1;done.add(u)
  try:
   b,m=get(u);f=norm(m["final"]) or u;dest=local(u,m["type"])
   vs,vr=classify_bytes_V_1(b,dest.suffix)  # V_1: never store HTML-for-PDF, captcha, soft-404
   if vs!="ok":raise ValueError("invalid_capture_V_1 "+vs+": "+vr+" sha256="+hashlib.sha256(b).hexdigest()[:16]+" bytes="+str(len(b)))
   if hashlib.sha256(b).hexdigest() in FALLBACK_SHA256_V_1:raise ValueError("invalid_capture_V_1 soft_fallback: server returned generic page for missing URL")
   dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(b)
   rec={"url":u,"final_url":f,"path":dest.as_posix(),"http_status":m["status"],"content_type":m["type"],"bytes":len(b),"sha256":hashlib.sha256(b).hexdigest(),"last_modified":m["last_modified"],"etag":m["etag"],"kind":"asset" if asset(u,m["type"]) else "page"}
   s["records"][u]=rec
   if rec["kind"]=="page" and ("html" in m["type"].lower() or b.lstrip()[:20].lower().startswith((b"<html",b"<!doctype html"))):
    p=Links();p.feed(b.decode("utf-8",errors="replace"))
    for v in p.items:
     if not v or v.startswith(SKIP):continue
     x=norm(urljoin(f,v))
     if x and x not in queued and x not in done and (branch(x) or (asset(x) and (own_V_1(x) or INCLUDE_EXTERNAL_V_1))):
      q.append(x);queued.add(x)
   print("CAPTURE",u,dest.as_posix(),len(b),flush=True)
  except Exception as e:
   route_failure_V_1(s,{"url":u,"error":type(e).__name__+": "+str(e)})
   print("FAIL",u,str(e),flush=True)
 passes=s.get("failure_retry_passes",0)
 if not q and s["failures"] and passes<2:
  retry=[norm(x["url"]) or x["url"] for x in s["failures"] if x.get("url")]
  for u in retry:
   if u not in q:q.append(u);done.discard(u)
  s["failures"]=[];s["failure_retry_passes"]=passes+1
 s["queue"]=list(q);s["queued"]=sorted(queued);s["done"]=sorted(done);s["sitemap_urls"]=site_urls;s["updated_utc"]=datetime.now(timezone.utc).isoformat()
 s["last_batch"]={"processed":processed,"remaining":len(q),"captures":len(s["records"]),"failures":len(s["failures"])};save(s)
 if q:print("BATCH_CONTINUE",s["last_batch"],flush=True);sys.exit(10)
 mapping={nk_V_1(u):Path(r["path"]) for u,r in s["records"].items()}; rewritten=0;missing=set();integrity=[]
 for u,r in s["records"].items():
  p=Path(r["path"])
  if not p.exists():integrity.append((u,"missing"));continue
  if (lfs_size_V_3(p) or p.stat().st_size) not in (r["bytes"],r.get("bytes_published_V_1")):integrity.append((u,"size mismatch"))  # V_1: rewritten pages legitimately differ from raw bytes
  if r["kind"]=="page":
   rewritten+=rewrite(p,u,mapping); r["bytes_published_V_1"]=p.stat().st_size
   parser=Links()
   try:parser.feed(p.read_text(encoding="utf-8",errors="replace"))
   except Exception:continue
   for v in parser.items:
    if v and not v.startswith(SKIP) and "_linked-assets/" not in v:
     x=norm(urljoin(u,v))
     if branch(x) and nk_V_1(x) not in mapping:missing.add((u,x))
 sm_missing=sorted(set(site_urls)-set(s["records"])); anchor_missing=sorted(set(anchors)-set(s["records"]))
 complete=not s["failures"] and not sm_missing and not anchor_missing and not missing and not integrity
 lines=["# eWTSP mirror — build and verification","",f"Generated UTC: {s['updated_utc']}",f"Source root: {ROOT}",f"Sitemap: {SITEMAP}","Repository root: eWTSP/ (source eTRIZ parent omitted).","Scope: sitemap-listed eWTSP pages plus recursively linked eWTSP pages and linked document/media/style/script assets. Third-party catalog-listed websites excluded.","Original URL path hierarchy and filenames retained. Local eWTSP/resource links rewritten to relative paths; external navigation remains external.","Existing timestamped source captures remain unchanged.","","## Verification","", "| Check | Result |","|---|---:|",f"| Sitemap eWTSP URLs | {len(site_urls)} |",f"| Actual WTSP entry points seeded | {len(anchors)} |",f"| Entry points not captured | {len(anchor_missing)} |",f"| Captured resources | {len(s['records'])} |",f"| Sitemap URLs missing | {len(sm_missing)} |",f"| Unresolved internal links | {len(missing)} |",f"| Capture failures | {len(s['failures'])} |",f"| Missing/size mismatch | {len(integrity)} |",f"| Local links rewritten | {rewritten} |",f"| Complete | {'YES' if complete else 'NO'} |",""]
 for title,rows in [("Sitemap omissions",sm_missing),("Entry-point omissions",anchor_missing),("Unresolved internal links",[f"{a} -> {b}" for a,b in sorted(missing)]),("Capture failures (in scope, blocking)",[f"{x['url']} — {x['error']}" for x in s["failures"]]),("Source serves HTML instead of the file (author-side, not blocking)",[f"{x['url']} — {x['error']}" for x in s.get("source_unavailable_V_1",[])]),("Out-of-scope failures (third-party, not blocking) — count only",[str(len(s.get("external_failures_V_1",[])))]),("Integrity errors",[f"{a} — {b}" for a,b in integrity])]:
  lines+=["## "+title,""]+["- "+str(x) for x in rows or ["None"]]+[""]
 s["verification"]={"sitemap_count":len(site_urls),"entry_points":anchors,"entry_points_missing":anchor_missing,"sitemap_missing":sm_missing,"unresolved_internal_links":[list(x) for x in sorted(missing)],"integrity_errors":[list(x) for x in integrity],"rewritten_links":rewritten,"complete":complete}
 save(s);REPORT.parent.mkdir(parents=True,exist_ok=True);REPORT.write_text("\n".join(lines),encoding="utf-8")
 print("FINAL_RESULT",json.dumps(s["verification"]),flush=True);sys.exit(0 if complete else 1)
if __name__=="__main__":main()
