#!/usr/bin/env python3
"""Enrich all 52 DE Sites historical records with source description text and raw HTML blocks."""
import json,re
from datetime import datetime,timezone
from pathlib import Path
from bs4 import BeautifulSoup

HTML=Path("data/source-captures/unarchived-html/20261129T035758Z/DE/src-de-sites-html-2024/Sites-DE.html")
DATA=Path("data/historical-records/de/sites-de-2024.jsonl")
OUT=Path("data/historical-records/de")
NOW=datetime.now(timezone.utc).isoformat()
SOURCE_ID="src-de-sites-html-2024"
SOURCE_URL="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/Sites-DE.html"
CODE_RE=re.compile(r"^(?:DE-\d{2}|DEx-\d{2})$")
records=[json.loads(x) for x in DATA.read_text(encoding="utf-8").splitlines() if x.strip()]
by_code={x["original_site_code"]:x for x in records}
soup=BeautifulSoup(HTML.read_text(encoding="utf-8",errors="replace"),"html.parser")
anchors=[a for a in soup.find_all("a",attrs={"name":True}) if CODE_RE.match(a.get("name",""))]
seen=set(); duplicates=[]; extracted=[]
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
    line= re.sub(r"\s+"," ",line_el.get_text(" ",strip=True)).strip() if line_el else ""
    top_blockquotes=[b for b in block.find_all("blockquote") if b.find_parent("blockquote") is None]
    desc_text="\n\n".join(re.sub(r"\s+"," ",b.get_text(" ",strip=True)).strip() for b in top_blockquotes if b.get_text(" ",strip=True).strip())
    desc_paragraphs=[]
    for b in top_blockquotes:
        for p in b.find_all("p"):
            desc_paragraphs.append({"text":re.sub(r"\s+"," ",p.get_text(" ",strip=True)).strip(),"raw_html":str(p)})
    urls=[]
    for a in (line_el.find_all("a",href=True) if line_el else []):
        urls.append({"href":a["href"],"text":re.sub(r"\s+"," ",a.get_text(" ",strip=True)).strip()})
    record=by_code.get(code)
    if record is None:
        extracted.append({"code":code,"status":"missing_existing_record","line":line})
        continue
    raw=record.setdefault("raw_record",{})
    raw.update({
        "source_line_text":line,
        "source_line_html":str(line_el) if line_el else None,
        "source_line_links":urls,
        "description_blocks_html":[str(b) for b in top_blockquotes],
        "description_paragraphs":desc_paragraphs,
        "source_block_html":fragment,
        "source_block_text":re.sub(r"\s+"," ",block.get_text(" ",strip=True)).strip(),
        "description_capture_status":"narrative_transcribed_raw_html_preserved" if desc_text else "source_block_preserved_no_substantive_narrative"
    })
    record["raw_description"]=desc_text or None
    record["capture_date"]=NOW[:10]
    record["capture_timestamp"]=NOW
    record["capture_method"]="scripted_html_extraction_with_raw_block_html_preserved"
    record["fidelity_status"]="source_description_text_and_raw_html_preserved"
    record["notes"]=(record.get("notes","")+" Original Sites-DE description block and paragraph HTML captured from the archived source response on 29 Nov 2026; no current-site verification or editorial rewriting is implied.").strip()
    extracted.append({"code":code,"status":"enriched","description_paragraphs":len(desc_paragraphs),"description_chars":len(desc_text),"source_block_chars":len(raw["source_block_text"])})

missing_source_codes=sorted(set(by_code)-seen)
extra_source_codes=sorted(seen-set(by_code))
DATA.write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in records),encoding="utf-8")
manifest={
 "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,"source_path":str(HTML),
 "capture_timestamp_utc":NOW,"existing_record_count":len(records),
 "source_anchor_count":len(anchors),"unique_source_codes":len(seen),
 "enriched_existing_records":sum(1 for x in extracted if x["status"]=="enriched"),
 "missing_existing_codes_in_source":missing_source_codes,
 "source_codes_without_existing_record":extra_source_codes,
 "duplicate_source_anchors":duplicates,
 "records_with_narrative":sum(1 for x in records if x.get("raw_description")),
 "records_without_substantive_narrative":sum(1 for x in records if not x.get("raw_description")),
 "de_codes":sum(1 for x in seen if x.startswith("DE-")),
 "dex_codes":sum(1 for x in seen if x.startswith("DEx-")),
 "note":"Existing historical record IDs and source order are preserved. Description prose, line HTML, description paragraph HTML and complete source block HTML are added without replacing prior index cross-references or source classification."
}
(OUT/"sites-de-extraction-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
report=[
 "# Germany Sites-DE — complete source description transcription","",
 f"Extraction timestamp (UTC): {NOW}","",
 f"- Existing historical records enriched: **{manifest['enriched_existing_records']}**",
 f"- Source anchors: **{manifest['source_anchor_count']}**",
 f"- Unique source codes: **{manifest['unique_source_codes']}**",
 f"- DE records: **{manifest['de_codes']}**",
 f"- DEx records: **{manifest['dex_codes']}**",
 f"- Records with narrative text: **{manifest['records_with_narrative']}**",
 f"- Records without substantive narrative: **{manifest['records_without_substantive_narrative']}**",
 f"- Existing records missing from source: {', '.join(missing_source_codes) or 'none'}",
 f"- Source anchors without existing record: {', '.join(extra_source_codes) or 'none'}",
 f"- Duplicate anchors: {', '.join(duplicates) or 'none'}","",
 "## Preservation","",
 "The existing 52 historical record IDs, row order, Index cross-reference IDs and source-section classifications are retained. The original source description text is added as raw_description; line HTML, description paragraph HTML and the complete source block HTML are retained in raw_record. The original Sites-DE.html response body remains separately preserved in the source-capture archive.",
 "",
 "The DE-03 owner-contributed form/PDF remains a separate source artifact; the Sites-DE page description is not substituted for that document.",
 "",
 "## Output",
 "",
 "- sites-de-2024.jsonl — enriched 52-record historical dataset.",
 "- sites-de-extraction-manifest.json — source/record crosswalk and counts."
]
(OUT/"sites-de-extraction-report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
print(json.dumps(manifest,ensure_ascii=False,indent=2))
