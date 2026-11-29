#!/usr/bin/env python3
"""Byte-preserving recursive mirror of the WTSP source corpus.

Scope: WTSP pages under the Nakagawa eWTSP tree, plus explicitly linked
source documents/media (including files hosted elsewhere). This does not
crawl catalog-listed third-party businesses or websites.
"""
import hashlib, json, os, re, time
from collections import deque
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit, unquote
from urllib.request import Request, urlopen

REPO = Path(".")
REGISTRY = REPO / "data/source-artifacts.jsonl"
ASSET_REGISTRY = REPO / "data/linked-assets.jsonl"
SOURCE_REGISTER = REPO / "sources/source-register.md"
TOP = "https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-Catalog-TopPage.html"
PROJECT_INDEX = "https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-index.html"
SOURCE_DOCS = "https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html"
USER_AGENT = "WTSP-ArchiveBot/1.0 (research preservation; contact via repository)"
MAX_PAGES = int(os.getenv("WTSP_MAX_PAGES", "5000"))
TIMEOUT = 45
EXTS = {".doc",".docx",".pdf",".ppt",".pptx",".xls",".xlsx",".zip",".7z",".rar",
".jpg",".jpeg",".png",".gif",".svg",".webp",".bmp",".tif",".tiff",".ico",
".mp4",".mov",".mp3",".wav",".avi",".m4v",".css",".js"}
STAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
ROOT = Path("data/source-captures/full-mirror") / STAMP

class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.urls=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        for k in ("href","src","data","poster"):
            v=a.get(k)
            if v: self.urls.append(v.strip())

def norm(url):
    p=urlsplit(url)
    if p.scheme not in ("http","https") or not p.netloc: return None
    # Strip fragments only; preserve query because it can identify a source resource.
    return urlunsplit((p.scheme.lower(),p.netloc.lower(),p.path or "/",p.query,""))

def is_wtsp_page(url):
    p=urlsplit(url)
    return p.hostname in {"www.osaka-gu.ac.jp","osaka-gu.ac.jp","www.ogjc.osaka-gu.ac.jp","ogjc.osaka-gu.ac.jp"} and "/php/nakagawa/TRIZ/eTRIZ/eWTSP/" in p.path

def is_asset(url, content_type=""):
    ext=Path(unquote(urlsplit(url).path)).suffix.lower()
    return ext in EXTS or any(x in content_type.lower() for x in (
        "application/pdf","officedocument","msword","ms-excel","powerpoint","image/","audio/","video/","application/zip"))

def safe_name(url, content_type=""):
    p=urlsplit(url); leaf=Path(unquote(p.path)).name or "index"
    leaf=re.sub(r"[^A-Za-z0-9._-]+","-",leaf)[:120]
    if not Path(leaf).suffix:
        if "html" in content_type: leaf += ".html"
        elif "pdf" in content_type: leaf += ".pdf"
        else: leaf += ".bin"
    return leaf

def load_jsonl(path):
    if not path.exists(): return []
    out=[]
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.strip():
            try: out.append(json.loads(line))
            except Exception: pass
    return out

source_rows=load_jsonl(REGISTRY)
asset_rows=load_jsonl(ASSET_REGISTRY)
known={}
for row in source_rows:
    u=row.get("source_url")
    if u: known[u]=row
for row in asset_rows:
    u=row.get("source_url")
    if u: known.setdefault(u, row)

seeds={TOP, PROJECT_INDEX, SOURCE_DOCS}
if SOURCE_REGISTER.exists():
    for u in re.findall(r"https?://[^\\s|)<>]+", SOURCE_REGISTER.read_text(encoding="utf-8")):
        seeds.add(u.rstrip(".,;"))
for u,row in known.items():
    if row.get("format") in {"html","web_article"}: seeds.add(u)

queue=deque(sorted({norm(x) for x in seeds if norm(x)}))
queued=set(queue); visited=set(); pages=[]; assets=[]; failures=[]
ROOT.mkdir(parents=True, exist_ok=False)
while queue and len(visited)<MAX_PAGES:
    url=queue.popleft()
    if url in visited: continue
    visited.add(url)
    # Reuse an existing byte archive when available; otherwise capture a fresh response.
    existing=known.get(url) or known.get(url.replace("www.ogjc.osaka-gu.ac.jp","www.osaka-gu.ac.jp"))
    body=None; info=None; ctype=""
    if existing and existing.get("raw_archive",{}).get("path"):
        old=Path(existing["raw_archive"]["path"])
        if old.exists():
            body=old.read_bytes()
            info={"requested_url":url,"final_url":url,"http_status":200,
                  "content_type":existing["raw_archive"].get("content_type",""),
                  "byte_count":len(body),"sha256":hashlib.sha256(body).hexdigest(),
                  "path":str(old),"reused_existing_archive":True}
            ctype=info["content_type"] or ""
    if body is None:
        try:
            req=Request(url,headers={"User-Agent":USER_AGENT})
            with urlopen(req,timeout=TIMEOUT) as r:
                body=r.read(); ctype=r.headers.get("Content-Type","")
                info={"requested_url":url,"final_url":r.geturl(),"http_status":r.status,
                      "content_type":ctype,"last_modified":r.headers.get("Last-Modified"),
                      "etag":r.headers.get("ETag"),"byte_count":len(body),
                      "sha256":hashlib.sha256(body).hexdigest()}
        except Exception as e:
            failures.append({"url":url,"status":"failed_capture","error_type":type(e).__name__,"error":str(e)})
            print("FAIL",url,type(e).__name__,str(e)[:200],flush=True); continue
    final=norm(info.get("final_url") or url) or url
    ctype=ctype or info.get("content_type","")
    asset=is_asset(final,ctype)
    if not info.get("reused_existing_archive"):
        host=re.sub(r"[^A-Za-z0-9.-]+","-",urlsplit(final).hostname or "host")
        rel=Path("resources")/host/(hashlib.sha256(final.encode()).hexdigest()[:12]+"-"+safe_name(final,ctype))
        target=ROOT/rel; target.parent.mkdir(parents=True,exist_ok=True); target.write_bytes(body)
        info["path"]=str(target)
    info["source_url"]=url
    info["status"]="archived_reused" if info.get("reused_existing_archive") else "archived"
    if asset:
        assets.append(info)
    elif is_wtsp_page(final) or "html" in ctype.lower() or body.lstrip()[:100].lower().startswith((b"<!doctype html",b"<html")):
        pages.append(info)
        try:
            parser=Links(); parser.feed(body.decode("utf-8",errors="replace"))
            for href in parser.urls:
                if not href or href.startswith(("mailto:","javascript:","data:","#")): continue
                nxt=norm(urljoin(final,href))
                if not nxt or nxt in queued or nxt in visited: continue
                if is_wtsp_page(nxt):
                    queue.append(nxt); queued.add(nxt)
                elif is_asset(nxt):
                    queue.append(nxt); queued.add(nxt)
        except Exception as e:
            failures.append({"url":url,"status":"link_parse_failed","error":str(e)})
    else:
        # Non-HTML, non-recognized response from a page-like URL is still preserved.
        assets.append(info)
    print("OK",info["status"],url,info["byte_count"],flush=True)

remaining=list(queue)
manifest={
 "generated_utc":datetime.now(timezone.utc).isoformat(),
 "capture_timestamp_utc":STAMP,
 "scope":"Recursive WTSP eWTSP HTML page crawl plus all explicitly linked document/media assets; excludes third-party catalog-listed websites.",
 "method":"Raw HTTP response-body preservation; no HTML rewriting or document conversion. Previously archived bytes reused where registry points to an existing local file.",
 "seed_urls":sorted(seeds),"max_pages":MAX_PAGES,"visited_urls":len(visited),
 "archived_html_pages":pages,"archived_assets":assets,"failures":failures,
 "not_yet_investigated_queue":remaining,
 "completion":"incomplete" if remaining or failures else "crawl_queue_exhausted"
}
(ROOT/"mirror-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\\n",encoding="utf-8")
# Append new captures to a URL-keyed crawl inventory, preserving all prior rows.
inventory=Path("data/full-mirror-url-inventory.jsonl")
old=load_jsonl(inventory); by={x.get("requested_url"):x for x in old}
for x in pages+assets: by[x["requested_url"]]=x
for x in failures: by[x["url"]]=x
for u in remaining: by.setdefault(u,{"url":u,"status":"not_yet_investigated"})
inventory.parent.mkdir(parents=True,exist_ok=True)
inventory.write_text("".join(json.dumps(x,ensure_ascii=False)+"\\n" for x in by.values()),encoding="utf-8")
print("RESULT",json.dumps({"pages":len(pages),"assets":len(assets),"failures":len(failures),"remaining":len(remaining),"manifest":str(ROOT/"mirror-manifest.json")}),flush=True)
