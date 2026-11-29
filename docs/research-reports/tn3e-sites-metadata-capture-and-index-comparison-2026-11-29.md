# TN3E Sites structured metadata capture and Index comparison

**Audit timestamp:** 2026-11-29T04:50:00+02:00  
**Session:** TN3E-SITES-METADATA-001  
**Repository:** `andzi/WTSP`, branch `main`  
**Sites source:** [Sites-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Sites-TN3E.html), latest update 18 May 2022  
**Index source:** [Index-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Index-TN3E.html), latest update 31 May 2022  
**Source author/editor:** Toru Nakagawa  
**Status:** All 63 code-labelled Sites entries have a structured metadata record. Narrative fidelity remains partial; the 13-record targeted Index subset has been compared.

## 1. Dataset created

File: `data/historical-records/tn3e/sites-tn3e.jsonl`

- 63 rows, 63 unique codes.
- Exact sequential code coverage TN3E-01 through TN3E-63.
- No duplicate codes.
- All 13 codes in the existing targeted Index subset are present.
- Each record stores source artifact ID, page version, code, source order, source locator, raw evaluation string, site name, URL, location, language, roles, note and search-page count where displayed.
- 20 entries now have source prose transcribed into `raw_description` (transcribed but not independently verified); 37 retain non-verbatim working summaries only; 6 have no substantive description captured.
- Summaries remain in `description_capture_summary_nonverbatim` even where raw text has been transcribed; they are not substituted for the source prose.
- TN3E-23's Bill Fowlkes contribution and Site Description Form are summarized with explicit attribution; a verbatim separate form capture remains pending.
- TN3E-62 preserves the historical transition from Robert Yaman's personal website to Mission Barns in its summary; the two identity states must remain distinct in later normalization.

The 63-code inventory at `data/research-notes/tn3e-sites-code-inventory.jsonl` is now marked `metadata_captured_description_summary_nonverbatim`, not pending.

## 2. Targeted Index comparison

Compared the 13 existing Index records with the Sites dataset by exact code and fields:
evaluation, site name, URL, location, language, roles and site-search-page count.

- 13/13 targeted Index codes found in Sites.
- 10/13 records match exactly across the compared fields.
- 3 records have field-level differences:

| Code | Index (31 May 2022) | Sites (18 May 2022) | Difference |
|---|---|---|---|
| TN3E-33 | `https://www.gov.uk/government/organisations/intellectual-property-office` | `https://www.gov.uk/government/organisations/intellectual-property-office/` | Trailing slash |
| TN3E-53 | `https://www.appleyardlees.com` | `https://www.appleyardlees.com/` | Trailing slash |
| TN3E-54 | `(a1) dedicated for information sending` | `(a1) Dedicated for information sending` | Capitalization only |

No value was overwritten. These are source-version observations, not corrections. The Index subset is 13 selected cross-reference rows, not a complete Index dataset.

## 3. Fidelity and section cautions

This is a structured metadata capture with a partial verbatim narrative layer: 20 descriptions transcribed, 37 summary-only, and 6 with no substantive description captured. The summaries remain separately labelled as non-verbatim. A later pass must transcribe the remaining source prose, preserving dated additions and attribution.

The Sites page's navigation groups and record-level evaluation histories do not always align as a simple current-grade partition. In particular, records retain strings such as `△←□`, `□△←□`, `○□←□` and `◎○L←◎L`. Do not replace these with a single normalized grade or infer that a record's current symbol alone determines its original source section.

The Index is three days later than the Sites page. The 95/96/92 source count discrepancies remain unresolved; the 63 coded Sites records must not be used to claim that all visited candidates or all Index count statements are reconciled.

## 4. Next steps

1. Complete verbatim narrative capture for the 37 summary-only records, keeping original 2019 prose and dated 2022 editorial additions distinguishable; independently verify the 20 already transcribed records.
2. Extract TN3E-23's owner form as a separate attributed artifact, preserving Bill Fowlkes as writer and the form's structured fields.
3. Reconcile all 63 Sites codes with the complete Index page, not just the 13 targeted rows. Preserve Index-only, Sites-only and field-different observations.
4. Recover/inspect the linked DOCX if possible and determine whether it resolves missing or aggregate-count discrepancies.
5. Produce a source-backed count reconciliation table. Keep unresolved differences explicit.

This dataset is not a current assessment of the listed websites and does not change any historical WTSP grade.
