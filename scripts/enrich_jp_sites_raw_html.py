#!/usr/bin/env python3
"""Enrich JP Sites records with raw source HTML while retaining existing narrative transcriptions."""
import json,re
from datetime import datetime,timezone
from pathlib import Path
from bs4 import BeautifulSoup

HTML=Path("data/source-captures/unarchived-html/20261129T035758Z/JP/src-jp-sites-html-2021/Sites-JP.html")
DATA=Path("data/historical-records/jp/sites-jp.jsonl")
OUT=Path("data/historical-records/jp")
NOW=datetime.now(timezone.utc).isoformat()
SOURCE_ID="src-jp-sites-html-2021"
SOURCE_URL="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Sites-JP.html"
CODE_RE=re.compile(r"^JP-\d{2}$")
def norm(s): return re.sub(r"\s+"," ",s or "").strip()

records=[json.loads(x) for x in DATA.read_text(encoding="utf-8").splitlines() if x.strip()]
by_code={x["original_site_code"]:x for x in records}
soup=BeautifulSoup(HTML.read_text(encoding="utf-8",errors="replace"),"html.parser")
anchors=[a for a in soup.find_all("a",attrs={"name":True}) if CODE_RE.match(a.get("name",""))]
seen=set(); duplicates=[]; comparisons=[]
for anchor in anchors:
    code=anchor["name"]
    if code in seen:
        duplicates.append(code); continue
    seen.add(code)
    start=anchor.find_parent("p")
    if start is None: continue
    next_anchor=anchor.find_next("a",attrs={"name":CODE_RE})
    end=next_anchor.find_parent("p") if next_anchor else None
    nodes=[]; node=start
    while node is not None and node is not end:
        if getattr(node,"name",None): nodes.append(node)
        node=node.next_sibling
    fragment="".join(str(n) for n in nodes)
    block=BeautifulSoup(fragment,"html.parser")
    paragraphs=block.find_all("p")
    line_el=next((p for p in paragraphs if code in p.get_text(" ",strip=True)),None)
    line=norm(line_el.get_text(" ",strip=True)) if line_el else ""
    top_blockquotes=[b for b in block.find_all("blockquote") if b.find_parent("blockquote") is None]
    desc_text="\n\n".join(norm(b.get_text(" ",strip=True)) for b in top_blockquotes if norm(b.get_text(" ",strip=True)))
    desc_paragraphs=[]
    for b in top_blockquotes:
        for p in b.find_all("p"):
            desc_paragraphs.append({"text":norm(p.get_text(" ",strip=True)),"raw_html":str(p)})
    urls=[{"href":a["href"],"text":norm(a.get_text(" ",strip=True))}
          for a in (line_el.find_all("a",href=True) if line_el else [])]
    record=by_code.get(code)
    if record is None:
        comparisons.append({"code":code,"status":"missing_existing_record"}); continue
    raw=record.setdefault("raw_record",{})
    existing=record.get("raw_description") or ""
    exact=norm(existing)==norm(desc_text)
    raw.update({"source_line_text":line,"source_line_html":str(line_el) if line_el else None,
      "source_line_links":urls,"description_blocks_html":[str(b) for b in top_blockquotes],
      "description_paragraphs":desc_paragraphs,"source_block_html":fragment,
      "source_block_text":norm(block.get_text(" ",strip=True)),
      "source_description_text_from_html":desc_text,
      "existing_manual_description_whitespace_normalized_match":exact})
    record["raw_description_from_html"]=desc_text or None
    record["capture_date"]=NOW[:10]; record["capture_timestamp"]=NOW
    record["capture_method"]="manual_narrative_plus_scripted_raw_html_capture"
    record["fidelity_status"]="manual_description_retained_and_original_html_block_preserved"
    record["notes"]=(record.get("notes","")+" Original Sites-JP source line, description paragraphs and complete HTML block preserved from the archived response on 29 Nov 2026. Existing manual raw_description remains unchanged; source_description_text_from_html is stored separately for comparison.").strip()
    comparisons.append({"code":code,"status":"enriched","description_paragraphs":len(desc_paragraphs),
                        "source_chars":len(desc_text),"existing_chars":len(existing),"exact_match_after_whitespace_normalization":exact})

missing_source_codes=sorted(set(by_code)-seen); extra_source_codes=sorted(seen-set(by_code))
DATA.write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in records),encoding="utf-8")
manifest={"source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,"source_path":str(HTML),
 "capture_timestamp_utc":NOW,"existing_record_count":len(records),"source_anchor_count":len(anchors),
 "unique_source_codes":len(seen),"enriched_existing_records":sum(1 for x in comparisons if x["status"]=="enriched"),
 "missing_existing_codes_in_source":missing_source_codes,"source_codes_without_existing_record":extra_source_codes,
 "duplicate_source_anchors":duplicates,"records_with_source_description":sum(1 for x in records if x.get("raw_description_from_html")),
 "manual_description_exact_matches_after_whitespace_normalization":sum(1 for x in comparisons if x.get("exact_match_after_whitespace_normalization")),
 "comparison_details":comparisons,
 "note":"Existing manual raw_description and historical record IDs are preserved unchanged. The source HTML text and raw block are stored separately to permit exact comparison without replacing prior transcription."}
(OUT/"sites-jp-html-enrichment-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
report=["# Japan Sites-JP — raw HTML enrichment and transcription comparison","",
 f"Extraction timestamp (UTC): {NOW}","",
 f"- Existing records: **{len(records)}**",
 f"- Source anchors: **{len(anchors)}**",
 f"- Records enriched: **{manifest['enriched_existing_records']}**",
 f"- Source descriptions captured: **{manifest['records_with_source_description']}**",
 f"- Existing manual descriptions matching source after whitespace normalization: **{manifest['manual_description_exact_matches_after_whitespace_normalization']}**",
 f"- Existing records missing from source: {', '.join(missing_source_codes) or 'none'}",
 f"- Source anchors without existing record: {', '.join(extra_source_codes) or 'none'}",
 f"- Duplicate anchors: {', '.join(duplicates) or 'none'}","",
 "## Preservation and comparison","",
 "The existing 26 manual narrative transcriptions remain unchanged in raw_description. The text extracted from the archived HTML is stored separately as raw_description_from_html and raw_record.source_description_text_from_html. The complete source block HTML, source line HTML, description paragraph HTML and source links are also preserved. This permits later exact editorial comparison without replacing the earlier transcription.",
 "",
 "No current-site verification is implied. The original Sites-JP.html response body remains separately preserved in the raw source archive."
]
(OUT/"sites-jp-html-enrichment-report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
print(json.dumps(manifest,ensure_ascii=False,indent=2))
