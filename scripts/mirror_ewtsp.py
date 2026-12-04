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
ROOT2_V_4="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/WTSP/"  # V_4: sibling project tree linked from eWTSP pages
OUT2_V_4=Path("WTSP"); EXTRA_SEEDS_V_4=[ROOT2_V_4+"Japan-TRIZSites/WTSP-jp-JapanTRIZSites.html"]  # V_4: only a link seen in captured pages, no guessed entry points
OUT=Path("eWTSP"); STATE=Path("data/ewtsp-mirror/checkpoint.json")
REPORT=Path("docs/research-reports/ewtsp-mirror-verification-2026-11-29.md")
BATCH=max(1,min(int(os.getenv("EWTSP_BATCH_SIZE","30")),100)); MAX=100*1024*1024
EXT={".pdf",".doc",".docx",".ppt",".pptx",".xls",".xlsx",".zip",".7z",".rar",".jpg",".jpeg",".png",".gif",".svg",".webp",".bmp",".tif",".tiff",".ico",".mp4",".mov",".mp3",".wav",".avi",".m4v",".css",".js"}
def nk_V_1(u):
 """V_1: http/https and www-insensitive key (records mix schemes; strict compare produced 309 false 'unresolved' links)."""
 p=urlsplit(u or ""); h=p.netloc.lower()
 path=re.sub(r"/index\.html?$","/",p.path)  # V_5: "dir/" and "dir/index.html" are the same resource
 return (h[4:] if h.startswith("www.") else h)+path+("?"+p.query if p.query else "")
MALFORMED_V_4=re.compile(r"/(https?[:;]?|:)/|%20https?:|/%20www\.|/www\.[^/]+/",re.I)
def malformed_link_V_4(u):
 """V_4: author wrote a third-party address as a relative link (e.g. href="www.x.com"), so it resolves under eWTSP/."""
 return bool(MALFORMED_V_4.search(urlsplit(u).path))
def rescan_links_V_5(s):
 """V_5: pages captured under older scope rules may link to in-scope URLs that were never queued; enqueue them once."""
 seen={nk_V_1(u) for u in s.get("queued",[])}|{nk_V_1(u) for u in s.get("done",[])}|{nk_V_1(u) for u in s["records"]}
 seen|={nk_V_1(x["url"]) for k in ("failures","source_unavailable_V_1","external_failures_V_1") for x in s.get(k,[])}|{nk_V_1(u) for u in s.get("large_external_V_4",{})}
 added=0
 for u,r in list(s["records"].items()):
  if r.get("kind")!="page":continue
  p=Path(r["path"])
  if not p.exists():continue
  try:pr=Links();pr.feed(p.read_bytes().decode("utf-8",errors="replace"))
  except Exception:continue
  for v in pr.items:
   if not v or v.startswith(SKIP) or "_linked-assets/" in v:continue
   x=norm(urljoin(u,v))
   if x and nk_V_1(x) not in seen and (branch(x) or (asset(x) and (own_V_1(x) or INCLUDE_EXTERNAL_V_1))):
    s["queue"].append(x);s["queued"].append(x);seen.add(nk_V_1(x));added+=1
 return added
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
 elif row["error"].startswith("ValueError: response >100MiB"):s.setdefault("large_pending_V_4",[]).append({"url":u,"error":row["error"]})  # V_4
 elif "html_masquerade" in row["error"] or "soft_404" in row["error"]:s.setdefault("source_unavailable_V_1",[]).append(row)
 else:s["failures"].append(row)
LARGE_MAX_V_4=int(os.getenv("WTSP_LARGE_MAX_BYTES",str(2*1024**3))); LARGE_PER_BATCH_V_4=int(os.getenv("WTSP_LARGE_PER_BATCH","2"))
def hash_large_V_4(u,limit=None):
 """V_4: stream-hash a file too big for git. Nothing is stored; the record keeps url, bytes, sha256 and server validators."""
 limit=LARGE_MAX_V_4 if limit is None else limit
 h=hashlib.sha256(); n=0
 with urlopen(Request(u,headers={"User-Agent":"WTSP-eWTSP-Mirror/1.0"}),timeout=60) as r:
  head=r.read(4096); n=len(head); h.update(head)
  ext=Path(unquote(urlsplit(u).path)).suffix.lower()
  if ext in (".mp4",".mov",".m4v"):
   vs,vr=classify_bytes_V_1(head,ext)
   if vs!="ok":raise ValueError("invalid_capture_V_1 "+vs+": "+vr)
  while True:
   c=r.read(1<<20)
   if not c:break
   n+=len(c); h.update(c)
   if n>limit:raise ValueError("larger than WTSP_LARGE_MAX_BYTES")
  cl=r.headers.get("Content-Length")
  if cl and int(cl)!=n:raise ValueError("short read: got "+str(n)+" of "+cl)
  return {"url":u,"bytes":n,"sha256":h.hexdigest(),"content_type":r.headers.get("Content-Type",""),"last_modified":r.headers.get("Last-Modified"),"etag":r.headers.get("ETag"),"verified_utc":datetime.now(timezone.utc).isoformat(),"storage":"external, not in git (over 100 MiB)"}
def process_large_V_4(s,per_batch=None):
 """V_4: hash up to per_batch pending large files; failures stay pending (max 3 attempts, then blocking failures)."""
 todo=s.get("large_pending_V_4",[]); keep=[]; done=0
 for row in todo:
  if done>=(LARGE_PER_BATCH_V_4 if per_batch is None else per_batch):keep.append(row);continue
  done+=1
  try:
   s.setdefault("large_external_V_4",{})[row["url"]]=hash_large_V_4(row["url"]); print("LARGE_HASHED",row["url"],flush=True)
  except Exception as e:
   row["attempts"]=row.get("attempts",0)+1; row["error"]="LargeFile: "+str(e)
   (keep if row["attempts"]<3 else s["failures"]).append(row); print("LARGE_FAIL",row["url"],str(e),flush=True)
 s["large_pending_V_4"]=keep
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
 p=urlsplit(u); return p.netloc.lower() in {"www.osaka-gu.ac.jp","osaka-gu.ac.jp"} and (p.path.startswith(urlsplit(ROOT).path) or p.path.startswith(urlsplit(ROOT2_V_4).path))  # V_4
def asset(u,ct=""):
 return Path(unquote(urlsplit(u).path)).suffix.lower() in EXT or any(x in ct.lower() for x in ("application/pdf","officedocument","msword","image/","audio/","video/","application/zip"))
def local(u,ct=""):
 p=urlsplit(u); path=unquote(p.path)
 if branch(u):
  base,rootpath=(OUT2_V_4,urlsplit(ROOT2_V_4).path) if path.startswith(urlsplit(ROOT2_V_4).path) else (OUT,urlsplit(ROOT).path)  # V_4
  rel=path[len(rootpath):] or "index.html"
  if rel.endswith("/"):rel+="index.html"
  out=base/rel
 else:
  rel=path.lstrip("/") or "index"
  if not Path(rel).suffix:rel+=".html" if "html" in ct.lower() else ".bin"
  out=OUT/"_linked-assets"/p.netloc.lower()/rel
 if p.query:out=out.with_name(out.stem+"__q_"+hashlib.sha256(p.query.encode()).hexdigest()[:10]+out.suffix)
 if not any(b.resolve() in out.resolve().parents for b in (OUT,OUT2_V_4)):raise ValueError("unsafe path")  # V_4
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
 site_urls=sitemap(); anchors=[ROOT+"index.html",ROOT+"eWTSP-index.html",ROOT+"eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-Catalog-TopPage.html"]; seeds=sorted(set(site_urls+anchors+EXTRA_SEEDS_V_4)); s=json.loads(STATE.read_text()) if STATE.exists() else {"root":ROOT,"queue":seeds,"queued":seeds,"done":[],"records":{},"failures":[]}
 if s["root"]!=ROOT:raise RuntimeError("scope mismatch")
 old_failures=s.get("failures",[]); normalized_failures=[]; changed_urls=False
 for row in old_failures:
  old=row.get("url"); new=norm(old) if old else old
  if new!=old:changed_urls=True
  if new:row["url"]=new
  normalized_failures.append(row)
 drop_fallback_records_V_3(s)  # V_3
 for q_ in s.get("quarantined_V_1",[]):  # V_5: earlier quarantined soft-404/fallback URLs are source-side misses, not unknowns
  if q_.get("status") in ("soft_fallback","soft_404") and q_["url"] not in {x["url"] for x in s.get("source_unavailable_V_1",[])}:s.setdefault("source_unavailable_V_1",[]).append({"url":q_["url"],"error":"invalid_capture_V_1 "+q_["status"]+": "+q_.get("reason","")})
 s["failures"]=[]
 for row in normalized_failures:route_failure_V_1(s,row)  # V_1: one-time migration of old failures into scope buckets
 s["queue"]=[norm(x) or x for x in s.get("queue",[])]
 s["queued"]=sorted(set(norm(x) or x for x in s.get("queued",[])))
 s["done"]=sorted(set(norm(x) or x for x in s.get("done",[])))
 if changed_urls:s["failure_retry_passes"]=0
 print("RESCAN_V_5 enqueued",rescan_links_V_5(s),flush=True)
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
 process_large_V_4(s)  # V_4
 passes=s.get("failure_retry_passes",0)
 if not q and s["failures"] and passes<2:
  retry=[norm(x["url"]) or x["url"] for x in s["failures"] if x.get("url")]
  for u in retry:
   if u not in q:q.append(u);done.discard(u)
  s["failures"]=[];s["failure_retry_passes"]=passes+1
 s["queue"]=list(q);s["queued"]=sorted(queued);s["done"]=sorted(done);s["sitemap_urls"]=site_urls;s["updated_utc"]=datetime.now(timezone.utc).isoformat()
 s["last_batch"]={"processed":processed,"remaining":len(q),"captures":len(s["records"]),"failures":len(s["failures"])};save(s)
 if q or s.get("large_pending_V_4"):print("BATCH_CONTINUE",s["last_batch"],flush=True);sys.exit(10)
 large_nk={nk_V_1(u) for u in s.get("large_external_V_4",{})}  # V_4
 mapping={nk_V_1(u):Path(r["path"]) for u,r in s["records"].items()}; rewritten=0;missing=set();integrity=[]
 for u,r in s["records"].items():
  p=Path(r["path"])
  if not p.exists():integrity.append((u,"missing"));continue
  if (lfs_size_V_3(p) or p.stat().st_size) not in (r["bytes"],r.get("bytes_published_V_1")) and not (r["kind"]=="page" and r.get("bytes_published_V_1") is None):integrity.append((u,"size mismatch"))  # V_5: unstamped legacy page is stamped below, not an error  # V_1: rewritten pages legitimately differ from raw bytes
  if r["kind"]=="page":
   rewritten+=rewrite(p,u,mapping); r["bytes_published_V_1"]=p.stat().st_size
   parser=Links()
   try:parser.feed(p.read_text(encoding="utf-8",errors="replace"))
   except Exception:continue
   for v in parser.items:
    if v and not v.startswith(SKIP) and "_linked-assets/" not in v:
     x=norm(urljoin(u,v))
     if branch(x) and nk_V_1(x) not in mapping and nk_V_1(x) not in large_nk:missing.add((u,x))  # V_4: hashed large files count as resolved
 expl={nk_V_1(x["url"]) for x in s.get("source_unavailable_V_1",[])}  # V_4
 author_side=sorted((a,b) for a,b in missing if nk_V_1(b) in expl or malformed_link_V_4(b)); blocking_missing={x for x in missing}-set(author_side)
 have={nk_V_1(u) for u in s["records"]}|set(nk_V_1(u) for u in s.get("large_external_V_4",{}))
 sm_missing=sorted(u for u in set(site_urls) if nk_V_1(u) not in have and nk_V_1(u) not in expl); anchor_missing=sorted(u for u in set(anchors) if nk_V_1(u) not in have)
 complete=not s["failures"] and not s.get("large_pending_V_4") and not sm_missing and not anchor_missing and not blocking_missing and not integrity  # V_4
 lines=["# eWTSP mirror — build and verification","",f"Generated UTC: {s['updated_utc']}",f"Source root: {ROOT}",f"Sitemap: {SITEMAP}","Repository root: eWTSP/ (source eTRIZ parent omitted).","Scope: sitemap-listed eWTSP pages plus recursively linked eWTSP pages and linked document/media/style/script assets. Third-party catalog-listed websites excluded.","Original URL path hierarchy and filenames retained. Local eWTSP/resource links rewritten to relative paths; external navigation remains external.","Existing timestamped source captures remain unchanged.","","## Verification","", "| Check | Result |","|---|---:|",f"| Sitemap eWTSP URLs | {len(site_urls)} |",f"| Actual WTSP entry points seeded | {len(anchors)} |",f"| Entry points not captured | {len(anchor_missing)} |",f"| Captured resources | {len(s['records'])} |",f"| Sitemap URLs missing | {len(sm_missing)} |",f"| Unresolved internal links | {len(missing)} |",f"| Capture failures | {len(s['failures'])} |",f"| Missing/size mismatch | {len(integrity)} |",f"| Local links rewritten | {rewritten} |",f"| Complete | {'YES' if complete else 'NO'} |",""]
 for title,rows in [("Sitemap omissions",sm_missing),("Entry-point omissions",anchor_missing),("Unresolved internal links (blocking)",[f"{a} -> {b}" for a,b in sorted(blocking_missing)]),("Links to pages missing at the source / malformed author links (not blocking)",[str(len(author_side))+" links; targets listed under source-unavailable"]),("Large files kept at the source (sha256 recorded, not blocking)",[f"{v['url']} — {v['bytes']} B — sha256 {v['sha256']}" for v in s.get("large_external_V_4",{}).values()]),("Capture failures (in scope, blocking)",[f"{x['url']} — {x['error']}" for x in s["failures"]]),("Source serves HTML instead of the file (author-side, not blocking)",[f"{x['url']} — {x['error']}" for x in s.get("source_unavailable_V_1",[])]),("Out-of-scope failures (third-party, not blocking) — count only",[str(len(s.get("external_failures_V_1",[])))]),("Integrity errors",[f"{a} — {b}" for a,b in integrity])]:
  lines+=["## "+title,""]+["- "+str(x) for x in rows or ["None"]]+[""]
 s["verification"]={"sitemap_count":len(site_urls),"entry_points":anchors,"entry_points_missing":anchor_missing,"sitemap_missing":sm_missing,"unresolved_internal_links":[list(x) for x in sorted(blocking_missing)],"author_side_links_V_4":len(author_side),"integrity_errors":[list(x) for x in integrity],"rewritten_links":rewritten,"complete":complete}
 save(s);REPORT.parent.mkdir(parents=True,exist_ok=True);REPORT.write_text("\n".join(lines),encoding="utf-8")
 print("FINAL_RESULT",json.dumps(s["verification"]),flush=True);sys.exit(0 if complete else 1)
if __name__=="__main__":main()
