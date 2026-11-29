#!/usr/bin/env python3
"""Enrich five Malaysia site-form records with original source HTML and form-table rows."""
import json,re
from datetime import datetime,timezone
from pathlib import Path
from bs4 import BeautifulSoup

HTML=Path("data/source-captures/unarchived-html/20261129T035758Z/MY/src-my-sites-html-2020/Sites-MY.html")
DATA=Path("data/historical-records/my/sites-my.jsonl")
OUT=Path("data/historical-records/my")
NOW=datetime.now(timezone.utc).isoformat()
SOURCE_ID="src-my-sites-html-2020"
SOURCE_URL="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-my/Sites-MY.html"
CODE_RE=re.compile(r"^MY-\d{2}$")
def norm(s): return re.sub(r"\s+"," ",s or "").strip()

records=[json.loads(x) for x in DATA.read_text(encoding="utf-8").splitlines() if x.strip()]
by_code={x["original_site_code"]:x for x in records}
source_html=HTML.read_text(encoding="utf-8",errors="replace")
anchor_re=re.compile(r"""<a\b[^>]*name=["'](MY-\d{2})["'][^>]*>""",re.I)
matches=list(anchor_re.finditer(source_html))
seen=set(); duplicates=[]; comparisons=[]
for match_index,match in enumerate(matches):
    code=match.group(1)
    if code in seen:
        duplicates.append(code); continue
    seen.add(code)
    end=matches[match_index+1].start() if match_index+1<len(matches) else len(source_html)
    full_fragment=source_html[match.start():end]
    # Stop at the balanced end of the site main blockquote. This excludes global
    # navigation/footer tables after MY-07 while retaining the MY-01 form table.
    quote_start=re.search(r"<blockquote\b", full_fragment, re.I)
    fragment=full_fragment[:quote_start.start()] if quote_start else full_fragment
    if quote_start:
        depth=0
        for tag in re.finditer(r"</?blockquote\b[^>]*>", full_fragment[quote_start.start():], re.I):
            if re.match(r"<blockquote", tag.group(0), re.I): depth += 1
            else:
                depth -= 1
                if depth == 0:
                    fragment=full_fragment[:quote_start.start()+tag.end()]
                    break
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
    tables=[]
    for ti,table in enumerate(block.find_all("table"),1):
        table_rows=[]
        for ri,row in enumerate(table.find_all("tr"),1):
            cells=[norm(cell.get_text(" ",strip=True)) for cell in row.find_all(["th","td"],recursive=False)]
            table_rows.append({"row_index":ri,"cells_text":cells,"raw_row_html":str(row)})
        tables.append({"table_index":ti,"row_count":len(table_rows),"rows":table_rows,"raw_table_html":str(table)})
    urls=[{"href":a["href"],"text":norm(a.get_text(" ",strip=True))}
          for a in (line_el.find_all("a",href=True) if line_el else [])]
    record=by_code.get(code)
    if record is None:
        comparisons.append({"code":code,"status":"missing_existing_record","line":line}); continue
    raw=record.setdefault("raw_record",{})
    raw.update({"source_line_text":line,"source_line_html":str(line_el) if line_el else None,
      "source_line_links":urls,"description_blocks_html":[str(b) for b in top_blockquotes],
      "description_paragraphs":desc_paragraphs,"form_tables":tables,
      "source_block_html":fragment,"source_block_text":norm(block.get_text(" ",strip=True)),
      "source_description_text_from_html":desc_text})
    record["raw_description_from_html"]=desc_text or None
    record["capture_date"]=NOW[:10]; record["capture_timestamp"]=NOW
    record["capture_method"]="scripted_html_extraction_with_raw_form_tables_preserved"
    record["fidelity_status"]="original_site_form_narrative_tables_and_raw_html_preserved"
    record["notes"]=(record.get("notes","")+" Original Sites-MY form narrative, table rows and complete HTML block preserved from the archived response on 29 Nov 2026; existing summary fields remain separate.").strip()
    comparisons.append({"code":code,"status":"enriched","description_paragraphs":len(desc_paragraphs),
                        "form_tables":len(tables),"form_table_rows":sum(x["row_count"] for x in tables),
                        "source_chars":len(desc_text)})

missing_existing=sorted(set(by_code)-seen); extra_source=sorted(seen-set(by_code))
DATA.write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in records),encoding="utf-8")
manifest={"source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,"source_path":str(HTML),
 "capture_timestamp_utc":NOW,"existing_form_record_count":len(records),"source_form_anchor_count":len(matches),
 "unique_source_codes":len(seen),"enriched_existing_records":sum(1 for x in comparisons if x["status"]=="enriched"),
 "missing_existing_codes_in_source":missing_existing,"source_codes_without_existing_record":extra_source,
 "duplicate_source_anchors":duplicates,"forms_with_source_description":sum(1 for x in records if x.get("raw_description_from_html")),
 "total_form_tables":sum(x.get("form_tables",0) for x in comparisons),
 "note":"Only five source-present site forms are enriched. The 13 △ Index entries have no Sites-MY forms and remain Index-only; no form or narrative is invented."}
(OUT/"sites-my-html-enrichment-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
report=["# Malaysia Sites-MY — original form narrative and table extraction","",
 f"Extraction timestamp (UTC): {NOW}","",
 f"- Existing form records enriched: **{manifest['enriched_existing_records']}**",
 f"- Source form anchors: **{manifest['source_form_anchor_count']}**",
 f"- Forms with source narrative: **{manifest['forms_with_source_description']}**",
 f"- Form tables extracted: **{manifest['total_form_tables']}**",
 f"- Existing records missing from source: {', '.join(missing_existing) or 'none'}",
 f"- Source anchors without existing record: {', '.join(extra_source) or 'none'}",
 f"- Duplicate anchors: {', '.join(duplicates) or 'none'}","",
 "## Scope and preservation","",
 "The Malaysia Index contains 18 entries: five source-present SiteIntro forms and 13 △ entries without forms. This extraction enriches only the five existing forms. The 13 △ entries remain Index-only; no missing forms are inferred.",
 "",
 "The original form table rows, cell text, row HTML, table HTML, description paragraphs and complete source block HTML are retained. Existing manual summaries remain separate from the source narrative."
]
(OUT/"sites-my-html-enrichment-report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
print(json.dumps(manifest,ensure_ascii=False,indent=2))
