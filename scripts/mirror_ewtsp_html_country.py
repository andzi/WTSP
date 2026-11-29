#!/usr/bin/env python3
"""Country-scoped, HTML-only WTSP mirror. One country per workflow run."""
import hashlib, json, os, re, sys
from collections import deque
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit, unquote, quote
from urllib.request import Request, urlopen

HOST = "www.osaka-gu.ac.jp"
BASE = "https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/"
COUNTRIES = {
    "JP": {"country": "Japan", "folder": "eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp", "files": ["Index-JP.html", "Sites-JP.html"]},
    "CN": {"country": "China P.R.", "folder": "eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-cn", "files": ["Index-CN.html", "Sites-CN.html"]},
    "MY": {"country": "Malaysia", "folder": "eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my", "files": ["Index-MY.html", "Sites-MY.html"]},
    "RUL": {"country": "Russia Region", "folder": "eWTSP-WorldCatalog/eWTSP-WorldCatalog-B-ru", "files": ["Index-RUL.html", "Sites-RUL.html"]},
    "UK": {"country": "United Kingdom", "folder": "eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-uk", "files": ["Index-UK.html", "Sites-UK.html"]},
    "DE": {"country": "Germany", "folder": "eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de", "files": ["Index-DE.html", "Sites-DE.html"]},
    "KR": {"country": "South Korea", "folder": "eWTSP-Outputs/eWTSP-D-Asia", "files": ["eWTSP-Output-D-kr-Korea-240429.html"], "crawl_links": False},
    "TW": {"country": "Taiwan", "folder": "eWTSP-Outputs/eWTSP-D-Asia", "files": ["eWTSP-Output-D-tw-Taiwan-230716.html"], "crawl_links": False},
    "MENA": {"country": "MENA Arabic Region", "folder": "eWTSP-Outputs/eWTSP-C-MidEast", "files": ["eWTSP-Outputs-C-MENA-230829.html"], "crawl_links": False},
    "AT": {"country": "Austria", "folder": "eWTSP-Outputs/eWTSP-A-Europe", "files": ["eWTSP-Outputs-A-Austria-230723.html"], "crawl_links": False},
    "CZ": {"country": "Czech Republic", "folder": "eWTSP-Outputs/eWTSP-A-Europe", "files": ["eWTSP-Outputs-A-CzechRepublic-230726.html"], "crawl_links": False},
    "FI": {"country": "Finland", "folder": "eWTSP-Outputs/eWTSP-A-Europe", "files": ["eWTSP-Outputs-A-Finland-230729.html"], "crawl_links": False},
    "GR": {"country": "Greece", "folder": "eWTSP-Outputs/eWTSP-A-Europe", "files": ["eWTSP-Outputs-A-Greece-230731.html"], "crawl_links": False},
    "HU": {"country": "Hungary", "folder": "eWTSP-Outputs/eWTSP-A-Europe", "files": ["eWTSP-Outputs-A-Hungary-230801.html"], "crawl_links": False},
    "IE": {"country": "Ireland", "folder": "eWTSP-Outputs/eWTSP-A-Europe", "files": ["eWTSP-Outputs-A-Ireland-230928.html"], "crawl_links": False},
    "S4-A-Austria": {"country": "Austria (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Austria-210727.html"], "crawl_links": False},
    "S4-A-Belgium": {"country": "Belgium (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Belgium-210608.html"], "crawl_links": False},
    "S4-A-CzechRepublic": {"country": "Czech Republic (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-CzechRepublic-210730.html"], "crawl_links": False},
    "S4-A-Denmark": {"country": "Denmark (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Denmark-210802.html"], "crawl_links": False},
    "S4-A-Finland": {"country": "Finland (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Finland-210602.html"], "crawl_links": False},
    "S4-A-France": {"country": "France (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-France-210515.html"], "crawl_links": False},
    "S4-A-Germany": {"country": "Germany (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Germany-210512.html"], "crawl_links": False},
    "S4-A-Greece": {"country": "Greece (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Greece-210908.html"], "crawl_links": False},
    "S4-A-Hungary": {"country": "Hungary (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Hungary-210911.html"], "crawl_links": False},
    "S4-A-Ireland": {"country": "Ireland (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Ireland-210907.html"], "crawl_links": False},
    "S4-A-Italy": {"country": "Italy (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Italy-210507.html"], "crawl_links": False},
    "S4-A-Netherlands": {"country": "Netherlands (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Netherlands-210601.html"], "crawl_links": False},
    "S4-A-Norway": {"country": "Norway (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Norway-210805.html"], "crawl_links": False},
    "S4-A-Poland": {"country": "Poland (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Poland-210516.html"], "crawl_links": False},
    "S4-A-Portugal": {"country": "Portugal (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Portugal-210906.html"], "crawl_links": False},
    "S4-A-Romania": {"country": "Romania (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Romania-210912.html"], "crawl_links": False},
    "S4-A-Spain": {"country": "Spain (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Spain-210905.html"], "crawl_links": False},
    "S4-A-Sweden": {"country": "Sweden (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Sweden-210609.html"], "crawl_links": False},
    "S4-A-Switzerland": {"country": "Switzerland (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-Switzerland-210728.html"], "crawl_links": False},
    "S4-A-UK": {"country": "United Kingdom (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-A-UK-210506.html"], "crawl_links": False},
    "S4-C-Iran": {"country": "Iran (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-C-Iran-210626.html"], "crawl_links": False},
    "S4-C-Israel": {"country": "Israel (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-C-Israel-210823.html"], "crawl_links": False},
    "S4-C-Turkey": {"country": "Turkey (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-C-Turkey-210723.html"], "crawl_links": False},
    "S4-D-Bangladesh": {"country": "Bangladesh (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Bangladesh-210918.html"], "crawl_links": False},
    "S4-D-HongKong": {"country": "Hong Kong (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-HongKong-211003.html"], "crawl_links": False},
    "S4-D-India": {"country": "India (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-India-210826.html"], "crawl_links": False},
    "S4-D-Indonesia": {"country": "Indonesia (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Indonesia-211005.html"], "crawl_links": False},
    "S4-D-Korea": {"country": "Korea (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Korea-210604.html"], "crawl_links": False},
    "S4-D-Pakistan": {"country": "Pakistan (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Pakistan-210917.html"], "crawl_links": False},
    "S4-D-Philippines": {"country": "Philippines (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Philippines-210924.html"], "crawl_links": False},
    "S4-D-Singapore": {"country": "Singapore (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Singapore-210921.html"], "crawl_links": False},
    "S4-D-SriLanka": {"country": "Sri Lanka (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-SriLanka-210918.html"], "crawl_links": False},
    "S4-D-Taiwan": {"country": "Taiwan (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Taiwan-210612-221218.html"], "crawl_links": False},
    "S4-D-Thailand": {"country": "Thailand (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Thailand-210614.html"], "crawl_links": False},
    "S4-D-Vietnam": {"country": "Vietnam (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-D-Vietnam-210919.html"], "crawl_links": False},
    "S4-E-Australia": {"country": "Australia (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-E-Australia-210523.html"], "crawl_links": False},
    "S4-E-NewZeeland": {"country": "New Zealand (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-E-NewZeeland-210913.html"], "crawl_links": False},
    "S4-F-Canada": {"country": "Canada (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-F-Canada-210610.html"], "crawl_links": False},
    "S4-G-Argentina": {"country": "Argentina (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Argentina-211031.html"], "crawl_links": False},
    "S4-G-Bolivia": {"country": "Bolivia (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Bolivia-211103.html"], "crawl_links": False},
    "S4-G-Brazil": {"country": "Brazil (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Brazil-211114.html"], "crawl_links": False},
    "S4-G-Chile": {"country": "Chile (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Chile-211103.html"], "crawl_links": False},
    "S4-G-Colombia": {"country": "Colombia (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Colombia-211107.html"], "crawl_links": False},
    "S4-G-CostaRica": {"country": "Costa Rica (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-CostaRica-211108.html"], "crawl_links": False},
    "S4-G-Mexico": {"country": "Mexico (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Mexico-210829.html"], "crawl_links": False},
    "S4-G-Nicaragua": {"country": "Nicaragua (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Nicaragua-211109.html"], "crawl_links": False},
    "S4-G-Peru": {"country": "Peru (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Peru-211102.html"], "crawl_links": False},
    "S4-G-Uruguay": {"country": "Uruguay (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-G-Uruguay-211105.html"], "crawl_links": False},
    "S4-H-Egypt": {"country": "Egypt (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-H-Egypt-211112.html"], "crawl_links": False},
    "S4-H-Kenya": {"country": "Kenya (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-H-Kenya-211114.html"], "crawl_links": False},
    "S4-H-Morocco": {"country": "Morocco (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-H-Morocco-211111.html"], "crawl_links": False},
    "S4-H-SouthAfrica": {"country": "South Africa (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-H-SouthAfrica-211114.html"], "crawl_links": False},
    "S4-L-ArabicLanguage": {"country": "Arabic Language (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-L-ArabicLanguage-210708.html"], "crawl_links": False},
    "S4-L-PortugueseLanguage": {"country": "Portuguese Language (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-L-PortugueseLanguage-210713.html"], "crawl_links": False},
    "S4-L-SpanishLanguage": {"country": "Spanish Language (4th-round survey)", "folder": "eWTSP-Outputs/eWTSP-Outputs-Survey-4th", "files": ["eWTSP-Outputs-Survey4th-L-SpanishLanguage-210709.html"], "crawl_links": False},
}
OUT = Path("eWTSP-html")
STATE_DIR = Path("data/ewtsp-html-mirror")
REPORT = Path("docs/research-reports/ewtsp-country-html-mirror-status.md")
BATCH = max(1, min(int(os.getenv("EWTSP_HTML_BATCH_SIZE", "5")), 10))

class HTMLLinks(HTMLParser):
    """Collect navigational anchors; ignore empty placeholder anchors."""
    def __init__(self):
        super().__init__()
        self.hrefs = []
        self.anchor = None
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag.lower() == "a":
            href = attrs.get("href", "").strip()
            self.anchor = {"href": href, "has_content": False} if href else None
        elif self.anchor and tag.lower() == "img" and attrs.get("alt", "").strip():
            self.anchor["has_content"] = True
    def handle_data(self, data):
        if self.anchor and data.strip():
            self.anchor["has_content"] = True
    def handle_endtag(self, tag):
        if tag.lower() == "a" and self.anchor:
            if self.anchor["has_content"]:
                self.hrefs.append(self.anchor["href"])
            self.anchor = None

def normalize(url):
    p = urlsplit(url.strip())
    if p.scheme.lower() not in ("http", "https") or not p.netloc:
        return None
    if p.fragment:
        p = p._replace(fragment="")
    path = re.sub(r"%(?![0-9A-Fa-f]{2})", "%25", p.path or "/")
    path = quote(path, safe="/%:@!$&'()*+,;=-._~")
    return urlunsplit((p.scheme.lower(), p.netloc.lower(), path, p.query, ""))

def same_country(url, folder_path):
    p = urlsplit(url)
    return (p.netloc.lower() in {HOST, "ogjc.osaka-gu.ac.jp", "www.ogjc.osaka-gu.ac.jp"}
            and p.path.startswith(folder_path))

def fetch_html(url, folder_path):
    req = Request(url, headers={"User-Agent": "WTSP-country-HTML-mirror/1.0"})
    with urlopen(req, timeout=40) as response:
        final = normalize(response.geturl())
        ctype = response.headers.get("Content-Type", "").lower()
        if not same_country(final, folder_path):
            raise ValueError("redirected outside the country folder: " + str(final))
        if "html" not in ctype and not urlsplit(final).path.lower().endswith((".html", ".htm")):
            raise ValueError("not HTML: " + ctype)
        body = response.read(20 * 1024 * 1024 + 1)
        if len(body) > 20 * 1024 * 1024:
            raise ValueError("HTML response exceeds 20 MiB safety limit")
        if "html" not in ctype and not body.lstrip()[:40].lower().startswith((b"<!doctype html", b"<html")):
            raise ValueError("response is not an HTML document")
        return body, {"final_url": final, "content_type": ctype, "status": response.status,
                      "last_modified": response.headers.get("Last-Modified")}

def local_path(url, folder_path):
    p = urlsplit(url)
    rel = unquote(p.path[len(folder_path):]).lstrip("/")
    if not rel:
        rel = "index.html"
    dest = OUT / Path(folder_path[len(urlsplit(BASE).path):]) / rel
    if OUT.resolve() not in dest.resolve().parents:
        raise ValueError("unsafe output path")
    return dest

def main():
    code = os.getenv("EWTSP_COUNTRY", "JP").upper()
    if code not in COUNTRIES:
        raise SystemExit("Unknown country code: " + code)
    cfg = COUNTRIES[code]
    folder_path = urlsplit(BASE).path + cfg["folder"] + "/"
    folder_url = "https://" + HOST + folder_path
    seeds = [normalize(folder_url + name) for name in cfg["files"]]
    state_path = STATE_DIR / (code + ".json")
    state_path.parent.mkdir(parents=True, exist_ok=True)
    state = json.loads(state_path.read_text(encoding="utf-8")) if state_path.exists() else {
        "country_code": code, "country": cfg["country"], "folder_url": folder_url,
        "queue": seeds[:], "queued": seeds[:], "done": [], "records": {}, "failures": [],
        "skipped_links": []
    }
    state.setdefault("skipped_links", [])
    # Reclassify the already-observed obsolete empty-anchor 404 from the first Japan crawl.
    for failure in list(state.get("failures", [])):
        if (failure.get("url", "").endswith("/World-A-TRIZSites-Catalogs.html")
                and "404.html" in failure.get("error", "")):
            state["skipped_links"].append({"url": failure["url"], "reason": "obsolete empty placeholder anchor; source returns 404"})
            state["failures"].remove(failure)
            done_urls = set(state.get("done", []))
            done_urls.discard(failure["url"])
            state["done"] = sorted(done_urls)
    if state["country_code"] != code or state["folder_url"] != folder_url:
        raise SystemExit("Country checkpoint scope mismatch")
    queue = deque(state.get("queue", []))
    queued, done = set(state.get("queued", [])), set(state.get("done", []))
    processed = 0
    while queue and processed < BATCH:
        url = queue.popleft()
        if url in done:
            continue
        processed += 1
        done.add(url)
        try:
            body, meta = fetch_html(url, folder_path)
            target = local_path(url, folder_path)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(body)
            state["records"][url] = {
                "url": url, "final_url": meta["final_url"], "path": target.as_posix(),
                "status": meta["status"], "content_type": meta["content_type"],
                "bytes": len(body), "sha256": hashlib.sha256(body).hexdigest(),
                "last_modified": meta["last_modified"]
            }
            parser = HTMLLinks()
            if cfg.get("crawl_links", True):
                parser.feed(body.decode("utf-8", errors="replace"))
            for href in parser.hrefs:
                if not href or href.startswith(("#", "mailto:", "javascript:", "data:", "tel:")):
                    continue
                candidate = normalize(urljoin(meta["final_url"], href))
                if (candidate and same_country(candidate, folder_path)
                    and urlsplit(candidate).path.lower().endswith((".html", ".htm"))
                    and candidate not in queued and candidate not in done):
                    queue.append(candidate)
                    queued.add(candidate)
            print("HTML_CAPTURE", code, url, target.as_posix(), len(body), flush=True)
        except Exception as exc:
            message = type(exc).__name__ + ": " + str(exc)
            if url not in seeds and "404.html" in message:
                state["skipped_links"].append({"url": url, "reason": "source link redirects to 404"})
                print("HTML_SKIP_404", code, url, flush=True)
            else:
                state["failures"].append({"url": url, "error": message})
                print("HTML_FAIL", code, url, str(exc), flush=True)

    mapping = {url: Path(row["path"]) for url, row in state["records"].items()}
    rewritten = 0
    unresolved = set()
    for source_url, row in state["records"].items():
        path = Path(row["path"])
        try:
            html = path.read_text(encoding="utf-8")
        except Exception:
            continue
        def replace(match):
            nonlocal rewritten
            raw = match.group(3).strip()
            if not raw or raw.startswith(("#", "mailto:", "javascript:", "data:", "tel:")):
                return match.group(0)
            target_url = normalize(urljoin(source_url, raw))
            target = mapping.get(target_url)
            if target is None:
                return match.group(0)
            rel = Path(os.path.relpath(target.as_posix(), path.parent.as_posix())).as_posix()
            parts = urlsplit(raw)
            if parts.query:
                rel += "?" + parts.query
            if parts.fragment:
                rel += "#" + parts.fragment
            rewritten += 1
            return match.group(1) + match.group(2) + quote(rel, safe="/%:@!$&'()*+,;=-._~?#") + match.group(2)
        updated = re.sub(r'(?is)(\bhref\s*=\s*)(["\'])(.*?)\2', replace, html)
        if updated != html:
            path.write_text(updated, encoding="utf-8")
        parser = HTMLLinks()
        if cfg.get("crawl_links", True):
            parser.feed(updated)
        for href in parser.hrefs:
            if not href or href.startswith(("#", "mailto:", "javascript:", "data:", "tel:")):
                continue
            target_url = normalize(urljoin(source_url, href))
            if target_url and same_country(target_url, folder_path) and urlsplit(target_url).path.lower().endswith((".html", ".htm")) and target_url not in mapping:
                unresolved.add((source_url, target_url))

    state["queue"] = list(queue)
    state["queued"] = sorted(queued)
    state["done"] = sorted(done)
    state["updated_utc"] = datetime.now(timezone.utc).isoformat()
    state["last_batch"] = {"processed": processed, "remaining": len(queue),
                           "captured_html": len(state["records"]), "failures": len(state["failures"])}
    state["verification"] = {"unresolved_same_country_html_links": [list(x) for x in sorted(unresolved)],
                             "rewritten_local_html_links": rewritten,
                             "complete": not queue and not state["failures"] and not unresolved}
    state_path.write_text(json.dumps(state, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    all_states = []
    for p in sorted(STATE_DIR.glob("*.json")):
        try:
            all_states.append(json.loads(p.read_text(encoding="utf-8")))
        except Exception:
            pass
    lines = ["# WTSP country HTML mirror — status", "",
             "Scope: HTML pages only, one country folder per run; no PDFs, office files, images, media, scripts, stylesheets, or third-party websites.",
             "Source folder structure and filenames are preserved under eWTSP-html/. Existing broad mirror/checkpoint is intentionally not used.",
             "", "| Country | HTML pages captured | Queue remaining | Failures | Unresolved local HTML links | Complete |",
             "|---|---:|---:|---:|---:|---|"]
    for item in all_states:
        v = item.get("verification", {})
        lines.append("| {} ({}) | {} | {} | {} | {} | {} |".format(
            item.get("country"), item.get("country_code"), len(item.get("records", {})),
            len(item.get("queue", [])), len(item.get("failures", [])),
            len(v.get("unresolved_same_country_html_links", [])), "YES" if v.get("complete") else "NO"))
    lines += ["", "## Current batch", "", "- Country: {} ({})".format(cfg["country"], code),
              "- Batch size: {}".format(BATCH),
              "- Captured HTML pages: {}".format(len(state["records"])),
              "- Remaining in this country queue: {}".format(len(queue)),
              "- Failures: {}".format(len(state["failures"])),
              "- Unresolved same-country HTML links: {}".format(len(unresolved)),
              "- Skipped dead source links (404): {}".format(len(state["skipped_links"])),
              "- Complete: {}".format("YES" if state["verification"]["complete"] else "NO"), "",
              "## Source record", "",
              "- Country folder: " + folder_url,
              "- Seed pages: " + ", ".join(seeds), "",
              "## Failed URLs", ""]
    lines += ["- {} — {}".format(x["url"], x["error"]) for x in state["failures"]] or ["- None"]
    lines += ["", "## Skipped dead source links (404)", ""]
    lines += ["- {} — {}".format(x["url"], x["reason"]) for x in state["skipped_links"]] or ["- None"]
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("BATCH_RESULT", json.dumps(state["last_batch"]), flush=True)
    if queue:
        sys.exit(10)
    sys.exit(0 if state["verification"]["complete"] else 1)

if __name__ == "__main__":
    main()
