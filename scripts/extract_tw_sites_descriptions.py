#!/usr/bin/env python3
"""Enrich the 11 Taiwan Stage 3a site-form records with original source HTML and narrative text."""
import json,re
from datetime import datetime,timezone
from pathlib import Path
from bs4 import BeautifulSoup

HTML=Path("data/source-captures/unarchived-html/20261129T035758Z/TW/src-tw-stage3a-html-2024/eWTSP-Output-D-tw-Taiwan-230716.html")
DATA=Path("data/historical-records/tw/sites-tw.jsonl")
OUT=Path("data/historical-records/tw")
NOW=datetime.now(timezone.utc).isoformat()
SOURCE_ID="src-tw-stage3a-html-2024"
SOURCE_URL="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-D-Asia/eWTSP-Output-D-tw-Taiwan-230716.html"
CODE_RE=re.compile(r"^TW-\d{2}$")
def norm(s): return re.sub(r"\s+"," ",s or "").strip()

records=[json.loads(x) for x in DATA.read_text(encoding="utf-8").splitlines() if x.strip()]
by_code={x["original_site_code"]:x for x in records}
source_html=HTML.read_text(encoding="utf-8",errors="replace")
marker=re.search(r"""name=["']SiteDesc["']""",source_html,re.I)
if not marker: raise RuntimeError("Could not locate Taiwan SiteDesc section anchor")
anchor_re=re.compile(r"""<a\b[^>]*name=["'](TW-\d{2})["'][^>]*>""",re.I)
matches=[m for m in anchor_re.finditer(source_html) if m.start()>marker.start()]
seen=set(); duplicates=[]; comparisons=[]; printed_mismatches=[]
for match_index,match in enumerate(matches):
    code=match.group(1)
    if code in seen:
        duplicates.append(code); continue
    seen.add(code)
    end=matches[match_index+1].start() if match_index+1<len(matches) else len(source_html)
    fragment=source_html[match.start():end]
    block=BeautifulSoup(fragment,"html.parser")
    paragraphs=block.find_all("p")
    line_el=next((p for p in paragraphs if code in p.get_text(" ",strip=True)),None)
    if line_el is None:
        line_el=next((p for p in paragraphs if re.search(r"TW-\d{2}",p.get_text(" ",strip=True))),None)
    line=norm(line_el.get_text(" ",strip=True)) if line_el else ""
    printed=re.search(r"TW-\d{2}",line)
    printed_code=printed.group(0) if printed else None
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
        comparisons.append({"code":code,"status":"missing_existing_record","line":line}); continue
    raw=record.setdefault("raw_record",{})
    body_codes=sorted(set(CODE_RE.findall(block.get_text(" ",strip=True))))
    recorded_form_code=raw.get("form_site_code_as_printed")
    raw.update({"source_line_text":line,"source_line_html":str(line_el) if line_el else None,
      "source_line_code_as_printed":printed_code,"source_block_site_code_mentions":body_codes,
      "form_site_code_as_printed_from_existing_record":recorded_form_code,"source_line_links":urls,
      "description_blocks_html":[str(b) for b in top_blockquotes],
      "description_paragraphs":desc_paragraphs,"source_block_html":fragment,
      "source_block_text":norm(block.get_text(" ",strip=True)),
      "source_description_text_from_html":desc_text})
    record["raw_description_from_html"]=desc_text or None
    record["capture_date"]=NOW[:10]; record["capture_timestamp"]=NOW
    record["capture_method"]="scripted_html_extraction_with_raw_form_block_preserved"
    record["fidelity_status"]="original_site_form_narrative_and_raw_html_preserved"
    record["notes"]=(record.get("notes","")+" Original Taiwan Stage 3a site-form narrative and raw HTML block preserved from the archived combined source response on 29 Nov 2026; existing summaries remain separate.").strip()
    if recorded_form_code and recorded_form_code!=code:
        printed_mismatches.append({"anchor_code":code,"printed_form_code":recorded_form_code,"source_block_site_code_mentions":body_codes})
    comparisons.append({"code":code,"status":"enriched","description_paragraphs":len(desc_paragraphs),
                        "source_chars":len(desc_text),"printed_form_code":printed_code})

missing_existing=sorted(set(by_code)-seen); extra_source=sorted(seen-set(by_code))
DATA.write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in records),encoding="utf-8")
manifest={"source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,"source_path":str(HTML),
 "capture_timestamp_utc":NOW,"existing_form_record_count":len(records),"site_description_anchor_count":len(matches),
 "unique_source_codes":len(seen),"enriched_existing_records":sum(1 for x in comparisons if x["status"]=="enriched"),
 "missing_existing_codes_in_source":missing_existing,"source_codes_without_existing_record":extra_source,
 "duplicate_source_anchors":duplicates,"form_code_print_mismatches":printed_mismatches,
 "records_with_source_description":sum(1 for x in records if x.get("raw_description_from_html")),
 "note":"Only the 11 source-present site forms are enriched. The 22 △ Index records without a Sites form remain Index-only; no form or narrative is invented for them. The TW-48 form's printed TW-15 code is preserved as a source mismatch."}
(OUT/"sites-tw-extraction-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
report=["# Taiwan Stage 3a — complete source-form narrative extraction","",
 f"Extraction timestamp (UTC): {NOW}","",
 f"- Existing form records enriched: **{manifest['enriched_existing_records']}**",
 f"- Site-description anchors after SiteDesc section: **{manifest['site_description_anchor_count']}**",
 f"- Records with source narrative: **{manifest['records_with_source_description']}**",
 f"- Existing records missing from source: {', '.join(missing_existing) or 'none'}",
 f"- Source anchors without existing record: {', '.join(extra_source) or 'none'}",
 f"- Duplicate anchors: {', '.join(duplicates) or 'none'}",
 f"- Printed form-code mismatches: {printed_mismatches}","",
 "## Scope and preservation","",
 "The combined Taiwan Stage 3a source contains 33 Index records (11 World Catalog entries and 22 △ entries) but only 11 site-description forms. This extraction enriches only those 11 source-present forms. The 22 △ entries remain Index-only; no missing forms are inferred.",
 "",
 "The TW-48 form is anchored as TW-48 but its body prints TW-15. Both values are retained separately in the historical record and manifest; no code correction is made.",
 "",
 "Existing non-verbatim summaries remain unchanged. The full source narrative, source line HTML, description paragraph HTML and complete source block HTML are stored separately."
]
(OUT/"sites-tw-extraction-report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
print(json.dumps(manifest,ensure_ascii=False,indent=2))
