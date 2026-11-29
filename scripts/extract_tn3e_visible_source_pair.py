#!/usr/bin/env python3
"""Extract TN3E Index rows and Sites blocks while retaining raw source HTML."""
import json, re
from datetime import datetime, timezone
from pathlib import Path
from bs4 import BeautifulSoup

ROOT=Path("data/source-captures/tn3-remaining/20261129T035559Z/TN3E")
OUT=Path("data/historical-records/tn3e/source-visible"); OUT.mkdir(parents=True,exist_ok=True)
CODE_RE=re.compile(r"^TN3E-\d{2}[a-z]?$")
CODE_IN_TEXT=re.compile(r"TN3E-\d{2}[a-z]?")
URL_RE=re.compile(r"(?:https?://|www\.)[^\s<>]+",re.I)
RELATED_RE=re.compile(r"TN\d[A-Z0-9]*-\d{2}")
NOW=datetime.now(timezone.utc).isoformat()

def clean(s): return re.sub(r"\s+"," ",s or "").strip()
def read(p): return p.read_text(encoding="utf-8",errors="replace")
def write_jsonl(p,items): p.write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in items),encoding="utf-8")

def extract_index(html,url):
    soup=BeautifulSoup(html,"html.parser"); out=[]; seen=set(); dup=[]
    for a in soup.find_all("a",href=True):
        m=re.search(r"#(TN3E-\d{2})$",a["href"])
        if not m or "Sites-TN3E.html" not in a["href"]: continue
        link_target_code=m.group(1); visible_code=clean(a.get_text(" ",strip=True));
        if not CODE_RE.match(visible_code): continue
        code=visible_code; tr=a.find_parent("tr")
        if tr is None: continue
        key=(code,str(tr))
        if key in seen: continue
        seen.add(key)
        cells=tr.find_all(["td","th"],recursive=False)
        vals=[clean(c.get_text(" ",strip=True)) for c in cells]
        vals += [""]*max(0,11-len(vals))
        if any(x["original_site_code"]==code for x in out): dup.append(code)
        out.append({
          "historical_record_id":"src-tn3e-index-primary-html-2022:"+code,
          "source_artifact_id":"src-tn3e-index-primary-html-2022","catalog_family":"C",
          "catalog_component":"TN3E Patent/IP — complete historical Index row",
          "source_version_date":"2022-05-31","source_url":url,"source_locator":"index-row:"+code,
          "original_site_code":code,"source_row_order":len(out)+1,
          "raw_record":{"evaluation":vals[2],"site_name":vals[3],"site_domain_urls":URL_RE.findall(vals[4]),
            "site_url_raw":vals[4],"site_location":vals[5],
            "site_languages":[v.strip() for v in re.split(r"[,;/]",vals[6]) if v.strip()],
            "roles_raw":vals[7],"description_flag":vals[8],"notes_raw":vals[9],
            "site_search_pages_count":vals[10],"index_link_target_code":link_target_code,"raw_cells_html":[str(c) for c in cells],"raw_row_html":str(tr)},
          "raw_description":None,"capture_date":NOW[:10],"capture_timestamp":NOW,
          "capture_method":"scripted_html_extraction_with_raw_row_html_preserved",
          "fidelity_status":"visible_source_row_transcribed_raw_html_preserved",
          "source_publication_writer":"Toru Nakagawa","source_publication_date":"2019-09-19",
          "notes":"Full visible Index row. Original row and cell HTML are preserved; no current-site verification or identity merge is implied."
        })
    return out,dup

def parse_line(line):
    cm=CODE_IN_TEXT.search(line); code=cm.group(0) if cm else None
    tail=line[cm.end():].strip() if cm else line
    parts=tail.split(None,1)
    ev=parts[0] if parts else ""
    tail=parts[1] if len(parts)>1 else ""
    leading=next((sym for sym in ("◎","○","□","△","－","−","ー","◯","◉") if ev.startswith(sym)),None)
    um=URL_RE.search(tail)
    name=clean(tail[:um.start()]) if um else clean(tail)
    siteurl=um.group(0).rstrip(".,;)") if um else ""
    loc=re.search(r"Location:\s*(.*?)\s*Language:",line,re.I)
    lang=re.search(r"Language:\s*(.*?)\s*(?:Site search|Roles of site:)",line,re.I)
    count=re.search(r"Site search\s*(.*?)\s*pages",line,re.I)
    roles=re.search(r"Roles of site:\s*(.*?)(?:Also See|$)",line,re.I)
    return {"original_site_code":code,"evaluation_leading_symbol":leading,"evaluation_raw_token":ev or None,"site_name":name,
      "site_url_raw":siteurl,"site_domain_urls":[siteurl] if siteurl else [],
      "site_location":clean(loc.group(1)) if loc else None,
      "site_languages":[clean(lang.group(1))] if lang else [],
      "site_search_pages_count":clean(count.group(1)) if count else None,
      "roles_raw":clean(roles.group(1)) if roles else None,
      "related_catalog_codes":sorted(set(RELATED_RE.findall(line)))}

def extract_sites(html,url):
    soup=BeautifulSoup(html,"html.parser"); anchors=[]
    for a in soup.find_all("a",attrs={"name":True}):
        if CODE_RE.match(a.get("name","")): anchors.append((a["name"],a))
    out=[]; seen=set(); dup=[]
    for code,a in anchors:
        if code in seen: dup.append(code); continue
        seen.add(code); start=a.find_parent("p")
        if start is None: continue
        nxt=a.find_next("a",attrs={"name":CODE_RE})
        end=nxt.find_parent("p") if nxt else None
        nodes=[]; node=start
        while node is not None and node is not end:
            if getattr(node,"name",None): nodes.append(node)
            node=node.next_sibling
        fragment="".join(str(n) for n in nodes); block=BeautifulSoup(fragment,"html.parser")
        paras=block.find_all("p")
        line_el=next((p for p in paras if code in p.get_text(" ",strip=True)),None)
        line=clean(line_el.get_text(" ",strip=True)) if line_el else ""
        parsed=parse_line(line)
        desc=block.find_all("blockquote")
        desc_html=[str(b) for b in desc]
        desc_text="\n\n".join(clean(b.get_text(" ",strip=True)) for b in desc if clean(b.get_text(" ",strip=True)))
        out.append({
          "historical_record_id":"src-tn3e-sites-primary-html-2022:"+code,
          "source_artifact_id":"src-tn3e-sites-primary-html-2022","catalog_family":"C",
          "catalog_component":"TN3E Patent/IP — complete historical Sites description block",
          "source_version_date":"2022-05-18","source_url":url,"source_locator":"sites-anchor:"+code,
          "original_site_code":code,"source_row_order":len(out)+1,
          "raw_record":{**parsed,"source_line_text":line,"description_blocks_html":desc_html,
            "source_block_html":fragment,"source_block_text":clean(block.get_text(" ",strip=True))},
          "raw_description":desc_text or None,"capture_date":NOW[:10],"capture_timestamp":NOW,
          "capture_method":"scripted_html_extraction_with_raw_source_block_preserved",
          "fidelity_status":"visible_source_block_transcribed_raw_html_preserved",
          "source_publication_writer":"Toru Nakagawa","source_publication_date":"2019-09-19",
          "notes":"Full visible Sites anchor block. Raw block HTML is preserved; extracted fields are aids to navigation and have not been normalized or identity-merged."
        })
    return out,dup

index_url="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-InnovationProcess/Index-TN3E.html"
sites_url="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-InnovationProcess/Sites-TN3E.html"
idx,idxdup=extract_index(read(ROOT/"Index-TN3E.html"),index_url)
sts,stsdup=extract_sites(read(ROOT/"Sites-TN3E.html"),sites_url)
write_jsonl(OUT/"index-tn3e.jsonl",idx); write_jsonl(OUT/"sites-tn3e.jsonl",sts)
ic={x["original_site_code"] for x in idx}; sc={x["original_site_code"] for x in sts}
def existing_codes(path):
    if not path.exists(): return set()
    return {json.loads(line).get("original_site_code") for line in path.read_text(encoding="utf-8").splitlines() if line.strip()}
existing_index_codes=existing_codes(OUT.parent/"index-tn3e.jsonl")
existing_sites_codes=existing_codes(OUT.parent/"sites-tn3e.jsonl")
existing_index_only=sorted(existing_index_codes-ic)
existing_sites_only=sorted(existing_sites_codes-sc)
manifest={"team_case_code":"TN3E","capture_timestamp_utc":NOW,
 "source_artifacts":["src-tn3e-index-primary-html-2022","src-tn3e-sites-primary-html-2022"],
 "index_visible_rows":len(idx),"sites_visible_anchors":len(sts),
 "index_duplicate_codes":idxdup,"sites_duplicate_codes":stsdup,
 "codes_only_in_index":sorted(ic-sc),"codes_only_in_sites":sorted(sc-ic),
 "matching_codes":len(ic&sc),"existing_index_record_codes_not_in_visible_source":existing_index_only,"existing_sites_record_codes_not_in_visible_source":existing_sites_only,"index_declared_search_result_total":186,"index_declared_top_sites_used":96,
 "index_declared_evaluation_counts":{"◎":5,"○":18,"□":37,"△":15,"irrelevant_or_neglected":17},
 "index_declared_evaluation_sum":92,
 "note":"The declared 186 Yahoo search results, top-96 selection, and evaluation subtotal 92 are distinct source claims. This extraction captures visible Index rows and Sites anchors only; it does not invent unshown records."}
(OUT/"extraction-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
report=["# TN3E complete visible source-pair extraction","",f"Extraction timestamp (UTC): {NOW}","",
 f"- Visible Index rows extracted: **{len(idx)}**",f"- Sites description anchors extracted: **{len(sts)}**",
 f"- Matching source codes: **{len(ic&sc)}**",
 f"- Index-only codes: {', '.join(sorted(ic-sc)) or 'none'}",
 f"- Sites-only codes: {', '.join(sorted(sc-ic)) or 'none'}",
 f"- Duplicate Index codes: {', '.join(idxdup) or 'none'}",
 f"- Duplicate Sites codes: {', '.join(stsdup) or 'none'}",\n f"- Existing Index dataset codes not visible in current Index HTML: {', '.join(existing_index_only) or 'none'}","",
 "## Historical count statements retained","",
 "The Index page says Yahoo Japan returned 186 sites, and states that the top 96 are used. Its displayed evaluation subtotals are 5 ◎ + 18 ○ + 37 □ + 15 △ + 17 irrelevant/neglected = 92. The 4-count gap against the top-96 statement is unresolved and is not filled by inference.",
 "",
 "The extraction counts only visible coded Index rows and named Sites anchors. The pre-existing 63-row Index dataset includes TN3E-20, which is not visible in this captured Index HTML; that existing record is retained separately and is not deleted or silently inserted into the source-visible extraction. Differences between Index and Sites are reported as source discrepancies, not silently repaired.","",
 "## Preservation","",
 "Every extracted record contains the original row/block HTML (plus raw cell/description fragments where applicable). The complete original response bodies remain preserved separately in the TN3E source-capture directory.","",
 "## Output files","",
 "- index-tn3e.jsonl — one record per visible Index row.",
 "- sites-tn3e.jsonl — one record per visible Sites anchor/block.",
 "- extraction-manifest.json — counts and source-code crosswalk summary."]
(OUT/"extraction-report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
print(json.dumps(manifest,ensure_ascii=False,indent=2))
