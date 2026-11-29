#!/usr/bin/env python3
"""Extract paragraph/table structure from the preserved TN3A preliminary DOCX without altering the source."""
import hashlib, json, zipfile
from datetime import datetime, timezone
from pathlib import Path
from docx import Document
from docx.oxml.text.paragraph import CT_P
from docx.oxml.table import CT_Tbl
from docx.text.paragraph import Paragraph
from docx.table import Table

SOURCE=Path("data/source-captures/unarchived-binary/20261129T040029Z/TN3A/src-tn3a-preliminary-docx-2019/eWTSP-Survey-3A-CreatThinkMethod-190514.docx")
OUT=Path("data/extracted-source-records/tn3a")
OUT.mkdir(parents=True,exist_ok=True)
NOW=datetime.now(timezone.utc).isoformat()
SOURCE_URL="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-Outputs-Survey-3rd/eWTSP-Survey-3A-CreatThinkMethod-190514.docx"
SOURCE_ID="src-tn3a-preliminary-docx-2019"

def sha256(data): return hashlib.sha256(data).hexdigest()
def write_jsonl(path,items):
    path.write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in items),encoding="utf-8")

doc=Document(str(SOURCE))
blocks=[]; table_rows=[]; table_summaries=[]
body=doc._element.body
table_index=0; paragraph_index=0
for block_order,child in enumerate(body.iterchildren(),1):
    if isinstance(child,CT_P):
        paragraph_index+=1
        p=Paragraph(child,doc._body)
        blocks.append({
            "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,
            "block_order":block_order,"block_type":"paragraph","paragraph_index":paragraph_index,
            "style":p.style.name if p.style else None,"text":p.text,
            "runs":[{"text":r.text,"bold":r.bold,"italic":r.italic,"underline":r.underline} for r in p.runs],
            "raw_ooxml":child.xml,"capture_timestamp_utc":NOW
        })
    elif isinstance(child,CT_Tbl):
        table_index+=1
        table=Table(child,doc._body)
        rows=[]
        for row_index,row in enumerate(table.rows,1):
            cells=[cell.text for cell in row.cells]
            item={
                "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,
                "block_order":block_order,"table_index":table_index,"row_index":row_index,
                "cells_text":cells,"raw_row_ooxml":row._tr.xml,
                "capture_timestamp_utc":NOW
            }
            table_rows.append(item); rows.append(cells)
        table_summaries.append({"table_index":table_index,"block_order":block_order,
                                "row_count":len(table.rows),"column_counts":[len(r.cells) for r in table.rows],
                                "rows_text":rows,"raw_table_ooxml":child.xml})
        blocks.append({
            "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,
            "block_order":block_order,"block_type":"table","table_index":table_index,
            "row_count":len(table.rows),"column_counts":[len(r.cells) for r in table.rows],
            "raw_ooxml":child.xml,"capture_timestamp_utc":NOW
        })

write_jsonl(OUT/"preliminary-docx-blocks.jsonl",blocks)
write_jsonl(OUT/"preliminary-docx-table-rows.jsonl",table_rows)
(OUT/"archive-verification.json").write_text(json.dumps({
    "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,"source_path":str(SOURCE),
    "byte_count":SOURCE.stat().st_size,"sha256":sha256(SOURCE.read_bytes()),
    "capture_timestamp_utc":NOW,"note":"Read-only extraction; original DOCX bytes are not modified."
},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")

media_root=Path("data/source-captures/tn3a-docx-media")/datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
media=[]; media_root.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(SOURCE) as z:
    for name in z.namelist():
        if not (name.startswith("word/media/") or name.startswith("word/embeddings/")): continue
        data=z.read(name)
        target=media_root/Path(name).name
        target.write_bytes(data)
        media.append({"docx_internal_path":name,"archive_path":str(target),
                      "byte_count":len(data),"sha256":sha256(data)})
media_manifest={"source_artifact_id":SOURCE_ID,"source_docx":str(SOURCE),
                "capture_timestamp_utc":NOW,"embedded_media_count":len(media),"files":media}
if media:
    (media_root/"media-manifest.json").write_text(json.dumps(media_manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")

source_bytes=SOURCE.read_bytes()
manifest={
    "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,"source_path":str(SOURCE),
    "source_byte_count":len(source_bytes),"source_sha256":sha256(source_bytes),
    "capture_timestamp_utc":NOW,"paragraph_count":paragraph_index,"table_count":table_index,
    "table_row_count":len(table_rows),"block_count":len(blocks),
    "tables":[{"table_index":x["table_index"],"row_count":x["row_count"],
               "column_counts":x["column_counts"]} for x in table_summaries],
    "embedded_media_count":len(media),
    "outputs":["preliminary-docx-blocks.jsonl","preliminary-docx-table-rows.jsonl",
               "preliminary-docx-manifest.json","preliminary-docx-report.md","archive-verification.json"],
    "note":"This is a structural extraction of a preliminary working DOCX, not a finalized TN3A Index/Sites catalog. All original paragraphs, tables, row OOXML and the original DOCX binary are retained separately."
}
(OUT/"preliminary-docx-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
report=[
 "# TN3A preliminary survey DOCX — structural extraction","",
 f"Extraction timestamp (UTC): {NOW}","",
 f"- Original DOCX bytes: {len(source_bytes):,}",
 f"- SHA-256: {sha256(source_bytes)}",
 f"- Paragraphs: {paragraph_index}",
 f"- Tables: {table_index}",
 f"- Table rows: {len(table_rows)}",
 f"- Embedded media files: {len(media)}","",
 "## Table inventory",""
]
for t in manifest["tables"]:
 report.append(f"- Table {t['table_index']}: {t['row_count']} rows; column counts: {t['column_counts']}")
report += [
 "","## Preservation","",
 "The original DOCX remains unchanged. Paragraph/table order, paragraph text, run formatting flags, table-cell text, raw paragraph/table/row OOXML, and embedded media bytes (if any) are preserved in separate extraction outputs.",
 "",
 "This preliminary document is not assumed to be the final TN3A catalog. Its records must remain distinct from the later TN3A2 Index/Sites pair and from the preliminary HTML page's one visible MindTools candidate.",
 "",
 "## Output files","",
 "- preliminary-docx-blocks.jsonl — paragraph and table blocks in document order.",
 "- preliminary-docx-table-rows.jsonl — one record per table row, with cell text and raw row OOXML.",
 "- preliminary-docx-manifest.json — byte checksum, structure counts and table inventory.",
 "- archive-verification.json — byte count and checksum alongside the source DOCX."
]
(OUT/"preliminary-docx-report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
print(json.dumps(manifest,ensure_ascii=False,indent=2))
