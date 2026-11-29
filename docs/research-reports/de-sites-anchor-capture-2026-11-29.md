# Germany Sites-DE source-anchor capture and fidelity report

**Capture date:** 2026-11-29  
**Source:** Toru Nakagawa, Sites-DE.html; posted 16 Dec 2022, latest update 30 Jan 2024  
**Source URL:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/Sites-DE.html  
**Dataset:** `data/historical-records/de/sites-de-2024.jsonl`

## 1. Scope and source confirmation

The source page explicitly states that it contains site descriptions for codes DE-nn and DEx-mm. It has three sections: TRIZ sites in Germany, Around-TRIZ sites in Germany, and TRIZ/Around-TRIZ sites located in other countries.

The captured 2022 Index contains exactly the corresponding 52 codes:
- DE-01–DE-19: 19 TRIZ sites in Germany.
- DE-20–DE-36: 17 Around-TRIZ sites in Germany.
- DEx-01–DEx-16: 16 sites located outside Germany.

The 14 separately captured neglected-site rows are outside this 52-code description set.

## 2. What was captured

A 52-row companion dataset now registers every source code and its corresponding Sites-DE page locator, in source order. Each row links to the existing Index record and records the source section plus a conservative description-availability status.

| Visible source content | Records |
|---|---:|
| Narrative text visible; not reproduced | 46 |
| Editor note only | 3 (DE-04, DE-06, DE-11) |
| No substantive description visible | 3 (DE-21, DEx-07, DEx-16) |
| **Total anchors** | **52** |

DE-03 includes a separate owner-contributed WTSP Standard Form and close introduction by Michael Orloff. These remain separately registered artifacts and are not flattened into the Sites-DE page record.

## 3. Fidelity and limits

This is a **source-anchor and coverage capture**, not a full transcription of 52 descriptions. The historical prose remains available at the original page; this dataset does not bulk-reproduce it. The `raw_description` fields are therefore null by design. The `description_capture_status` field indicates what kind of text is visible at each anchor; it does not assess the current website.

No current website verification, canonical identity merge, or new evaluation has been performed. DEx records remain explicitly outside Germany. The original source's historical names, grades and descriptions should be consulted directly when editorial summaries or current records are developed.

## 4. Validation

- 52 rows captured.
- Code sequence follows the existing Index dataset exactly: DE-01–DE-36, then DEx-01–DEx-16.
- Each companion row links to its corresponding historical Index record ID.
- No code was invented and no source description was presented as fully transcribed.
- The Sites-DE source artifact remains `partial` because source prose and binary archival are not complete.

## 5. Next steps

1. Capture the DE-03 owner form and close introduction as separately attributed structured evidence, retaining the already registered HTML/PDF artifacts and their partial status.
2. Consider a concise editorial summary layer for selected DE records, separately from historical raw records and within source-use limits.
3. Proceed with the next full source-pair priority: TN3B/C/D/E Index imports, or revisit the sequence if new source evidence changes priority.


## 6. DE-03 owner form — structured fields captured

A separate one-record dataset, `data/historical-records/de/de03-owner-form-2022.jsonl`, now captures the structured fields of the owner-contributed WTSP Standard Form embedded under DE-03. It preserves the form's site name, two URLs, location/language, roles, owner evaluation, application phases, application field, methods, writer and form date. The writer is Michael Orloff; the form date is 26 Dec 2022.

The long-form introduction is not copied into this record. The linked close introduction remains separately registered as HTML and PDF artifacts; the PDF binary has not been downloaded or checksummed. The form capture is marked `transcribed_unverified` pending comparison with an archived original page/binary.


## Completed full description transcription — 29 November 2026

The 52 Sites-DE records are no longer locator-only placeholders. A reproducible parser enriched all 52 existing JSONL records with source line text/HTML, all top-level description blocks and paragraphs, complete source-block HTML, and extracted raw_description text.

- Source anchors: 52 unique (36 DE + 16 DEx).
- Existing records enriched: 52/52; no missing or extra codes; no duplicate anchors.
- Narrative text present: 51 records.
- No substantive narrative: DEx-16; its complete source block is still preserved.
- Existing record IDs, row order, Index cross-reference IDs and source-section classifications were retained.

The original Sites-DE.html response body remains preserved separately. The DE-03 owner-contributed Standard Form/PDF remains a separate source artifact and was not substituted for the page description.

See `data/historical-records/de/sites-de-extraction-report.md` and the reproducible parser `scripts/extract_de_sites_descriptions.py`.
