#!/usr/bin/env python3
"""Turn the 68 visible site headings in the TN3A preliminary DOCX into source-faithful candidate records."""
import json, re
from datetime import datetime, timezone
from pathlib import Path

SOURCE=Path("data/extracted-source-records/tn3a/preliminary-docx-blocks.jsonl")
OUT=Path("data/extracted-source-records/tn3a")
NOW=datetime.now(timezone.utc).isoformat()
SOURCE_ID="src-tn3a-preliminary-docx-2019"
SOURCE_URL="https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-Outputs-Survey-3rd/eWTSP-Survey-3A-CreatThinkMethod-190514.docx"
URL_RE=re.compile(r"(?:https?://|www\.)[^\s\t]+|[a-z0-9-]+(?:\.[a-z0-9-]+)+/[^\s\t]*",re.I)
CODE_RE=re.compile(r"TN3A-\d{2}")

blocks=[json.loads(line) for line in SOURCE.read_text(encoding="utf-8").splitlines() if line.strip()]
def is_candidate(x):
    t=(x.get("text") or "").strip()
    return (x.get("style")=="Heading 2"
            and bool(re.match(r"^(?:◎|○|□|☐|△|－|-|〇|◯)",t))
            and bool(URL_RE.search(t)))
candidates=[x for x in blocks if is_candidate(x)]
records=[]
for order,heading in enumerate(candidates,1):
    pos=blocks.index(heading)
    following=[]
    for block in blocks[pos+1:]:
        if block.get("style")=="Heading 2":
            break
        following.append(block)
    text=heading.get("text") or ""
    um=URL_RE.search(text)
    url=um.group(0).rstrip(".,;)") if um else ""
    prefix=text[:um.start()].strip() if um else text.strip()
    em=re.match(r"^([◎○□☐△－\-〇◯](?:\s*(?:or|←|→|[◎○□☐△－\-〇◯?？]))*)\s+(.+)$",prefix,re.I)
    if em:
        evaluation=em.group(1).strip(); name=em.group(2).strip()
    else:
        parts=[p.strip() for p in text.split("\t")]
        evaluation=parts[0] if parts else ""; name=parts[1] if len(parts)>1 else ""
    extra=text[um.end():].strip() if um else ""
    segment=[heading]+following
    records.append({
        "preliminary_candidate_id":f"{SOURCE_ID}:candidate-{order:03d}",
        "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,
        "source_version_date":"2019-05-14","source_publication_writer":"Toru Nakagawa",
        "source_locator":f"DOCX body paragraph block {heading['block_order']}",
        "preliminary_candidate_order":order,"original_site_code":None,
        "evaluation_raw":evaluation,"site_name_raw":name,"site_url_raw":url,
        "heading_extra_raw":extra,
        "related_tn3a_codes_in_block":sorted(set(CODE_RE.findall(" ".join(x.get("text","") for x in segment)))),
        "source_block_text":"\n".join(x.get("text","") for x in segment),
        "raw_source_paragraphs":[{"block_order":x["block_order"],"paragraph_index":x.get("paragraph_index"),
                                  "style":x.get("style"),"text":x.get("text"),
                                  "raw_ooxml":x.get("raw_ooxml")} for x in segment],
        "capture_timestamp_utc":NOW,
        "capture_method":"paragraph-sequence extraction from byte-preserved preliminary DOCX",
        "fidelity_status":"preliminary_candidate_and_following_paragraphs_preserved",
        "notes":"Preliminary search candidate only. No final TN3A catalog code is assigned and no current-site verification is implied."
    })
out=OUT/"preliminary-site-candidates.jsonl"
out.write_text("".join(json.dumps(x,ensure_ascii=False)+"\n" for x in records),encoding="utf-8")
manifest={
 "source_artifact_id":SOURCE_ID,"source_url":SOURCE_URL,"capture_timestamp_utc":NOW,
 "docx_paragraph_count":len(blocks),"visible_preliminary_site_candidates":len(records),
 "declared_search_result_total":117,"declared_evaluated_candidates":68,
 "declared_quick_evaluation_not_shown":40,"declared_count_subtotal":108,
 "unreconciled_declared_count_gap":9,
 "declared_evaluation_counts":{"◎":1,"○":4,"□":15,"△":3,"－":45},
 "declared_evaluation_sum":68,
 "candidate_codes_assigned":0,
 "note":"The source itself states 117 sites listed, 68 evaluated candidates, and 40 quick-evaluated irrelevant/neglected sites not shown. 68+40=108, leaving a 9-site gap. The extracted 68 visible headings match the stated evaluated-candidate subtotal; no missing sites are invented."
}
(OUT/"candidate-extraction-manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
report=[
 "# TN3A preliminary DOCX — visible candidate records","",
 f"Extraction timestamp (UTC): {NOW}","",
 f"- Preliminary DOCX paragraphs: **{len(blocks)}**",
 f"- Visible site candidate headings extracted: **{len(records)}**",
 "- Final TN3A catalog codes assigned: **0**",
 "",
 "## Source count statements retained","",
 "The preliminary HTML/DOCX source states that 117 sites were listed. It gives 68 evaluated candidates (1 ◎, 4 ○, 15 □, 3 △, 45 －) and says another 40 quick-evaluated irrelevant/neglected sites are not shown. The visible subtotal is 68; 68+40=108, leaving a 9-site gap against 117.",
 "",
 "The 68 visible headings in the DOCX have been extracted as preliminary candidates. Mixed/uncertain evaluations and already-listed markers are retained exactly in evaluation_raw; they are not normalized into final catalog grades.",
 "",
 "## Relationship to later TN3A/TN3A2 material","",
 "The DOCX is a preliminary survey working file dated 14 May 2019. It is not a finalized TN3A Index/Sites pair. The separate TN3A2 Index/Sites source pair and the preliminary HTML page's MindTools candidate remain distinct sources. No code relationship such as TN3A-04 is asserted by this extraction.",
 "",
 "## Preservation","",
 "Every candidate includes its source heading and following paragraph sequence, including the raw OOXML for those paragraphs. The original DOCX binary and its embedded media are preserved separately.",
 "",
 "## Output",
 "",
 "- preliminary-site-candidates.jsonl — 68 preliminary candidate records.",
 "- candidate-extraction-manifest.json — source counts and extraction summary."
]
(OUT/"candidate-extraction-report.md").write_text("\n".join(report)+"\n",encoding="utf-8")
print(json.dumps(manifest,ensure_ascii=False,indent=2))
