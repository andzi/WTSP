# TN3D Index and Sites source-pair re-access audit

**Audit timestamp:** 2026-11-29T04:48:41+02:00  
**Session:** TN3D-SOURCE-PAIR-REACCESS-001  
**Repository:** `andzi/WTSP`, branch `main`  
**Source surveyor/editor:** Toru Nakagawa  
**Purpose:** Reopen the authoritative TN3D Index and Sites pages on the primary host, record their current historical statements and identify cross-page issues before full transcription.

## 1. Sources successfully reopened

### Index
- URL: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3D-Quality/Index-TN3D.html
- Page title: World WTSP Catalog (TN3D Part) Index
- Surveyor: Toru Nakagawa
- Search date: 18 July 2019; processing finished 11 September 2019
- Latest update stated: 31 May 2022
- Rendered page: 315 lines in the browser-readable source.

### Sites descriptions
- URL: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3D-Quality/Sites-TN3D.html
- Page title: World WTSP Catalog (TN3D Part) Sites Descriptions
- Surveyor: Toru Nakagawa
- Search date: 18 July 2019; processing finished 11 September 2019
- Latest update stated: 8 May 2022; footer says 26 May 2022
- Rendered page: 1,199 lines in the browser-readable source.
- The editor explicitly says the Sites page basically corresponds to the Index, and that site “About us” descriptions were excerpted as quick alternatives. The page was revised substantially in May 2022, especially for sites initially evaluated □ or □△.

The earlier registered ogjc mirror timed out; the original www.osaka-gu.ac.jp host is now accessible for both pages. This audit therefore registers the primary-host URLs as the working source URLs, without deleting the prior mirror provenance.

## 2. Original 2019 survey counts

The Index editor's note says Yahoo Japan returned 223 sites. The initial tentative grade totals were:

| Original grade | Count |
|---|---:|
| ◎ | 16 |
| ○ | 38 |
| □ | 86 |
| △ | 36 |
| － | 41 |
| **Total** | **217** |

The 217 total is six below the 223 search results. The source does not explain the six-result difference in the Index note.

The Index's interim search-results section gives a more granular split:

| Interim grade | Count |
|---|---:|
| ◎ | 14 |
| ◎○ | 2 |
| ○ | 29 |
| ○□ | 9 |
| □ | 78 |
| □△ | 8 |
| △ | 29 |
| △－ | 7 |
| － | 41 |
| **Total** | **217** |

The arithmetic reconciles exactly to 217. The World Catalog portion also reconciles at the interim stage: 14 + 2 + 29 + 9 + 78 + 8 = 140 (◎/○/□ and undecided combinations), matching the simplified Index statement that 140 ◎/○/□ sites are shown.

## 3. Later 2022 revision signals and visible table structure

- The Index page says it was revised substantially by 8 May 2022 and was last updated 31 May 2022.
- Its section headings still display the earlier totals 16 ◎, 38 ○ and 86 □. They should be preserved as source statements, not assumed to be verified current row counts after later evaluation changes.
- The 2022 Index visibly records evaluation changes and composite evaluations. Examples include CFI (TN3D-06, ○←◎), edX (TN3D-13, ○L←◎L), Stanford University (TN3D-14, ○), Edraw (TN3D-55, ○□←□), Dassault Systems 3DS (TN3D-97, ○□←□), and Scrum Guides (TN3D-122, ○□←□).
- The Index has a separate “Deleted from World WTSP Catalogs” table with seven visible records: TN3D-73, TN3D-74, TN3D-89, TN3D-104, TN3D-131, TN3D-92 and TN3D-130.
- The Sites page includes TN3D-132 (Honeywell: Sparta Systems) with an explicit May 2022 note that it was deleted because it duplicated TN3D-82. TN3D-132 does not appear among the seven rows in the Index's visible deleted table. This is a concrete Index/Sites coverage discrepancy to retain and investigate.
- The Sites page confirms the final sequence reaches TN3D-140. The presence of code TN3D-140 is directly visible, but a full code-by-code inventory and exact Index/Sites row comparison have not yet been completed.

These observations do not justify assuming that the old section headings equal the number of currently displayed rows. A complete row inventory must determine actual active, composite, changed and deleted entries by code.

## 4. Preliminary cross-page findings

1. Both primary source pages are now accessible and suitable for full structured capture.
2. The 2019 initial and interim grade totals are arithmetically consistent at 217, but six below the 223 search-result count.
3. The 140 World Catalog count matches the interim ◎/○/□/composite subtotal, not the full 217-site survey.
4. The 2022 Index has seven explicitly listed deleted records; the Sites page has an additional TN3D-132 deletion note for duplication with TN3D-82.
5. The Index and Sites pages have different last-updated dates (31 May and 8 May 2022 respectively). Their source-specific evaluation and metadata fields must remain separate.
6. No current website availability or quality evaluation is implied by these historical records.

## 5. Existing repository coverage

The repository's targeted TN3D cross-reference subset contains seven Index records and five Sites-description records, selected because they were explicitly cross-referenced by other WTSP records. The two files are separate and do not have equal row counts. They are stored in:
- `data/historical-records/tn3d/cross-referenced-index-records.jsonl`
- `data/historical-records/tn3d/cross-referenced-site-descriptions.jsonl`

Those 12 records (7 Index + 5 Sites) are a cross-reference subset, not a complete TN3D import. Preserve them and compare them by exact code when full datasets are created. Their existing artifact IDs (`src-tn3d-index-html-2022` and `src-tn3d-sites-html-2022`) continue to identify the originally registered ogjc-host sources. The newly re-accessed primary-host sources have distinct IDs: `src-tn3d-index-primary-html-2022` and `src-tn3d-sites-primary-html-2022`; use these IDs for new full captures so the source provenance remains unambiguous.

## 6. Next capture sequence

1. Create a full TN3D Index code inventory in source row order, including all visible active and deleted entries; record section placement and original evaluation strings.
2. Create a full Sites-page code inventory, including records that have editor notes indicating deletion, duplication, URL redirects or changed evaluations.
3. Transcribe the full Index metadata into a separate historical JSONL dataset; do not overwrite the targeted cross-reference subset.
4. Transcribe the Sites page metadata and source narrative into a separate dataset, preserving raw text, editor notes, author/date attribution and exact source anchors.
5. Compare Index and Sites by code and field; explicitly report absent, duplicate, reordered or conflicting rows.
6. Resolve the 223/217 gap and the 2022 deleted-record discrepancies only with source evidence. Do not invent missing rows or force totals to match.
7. Check the official [World Source Documents register](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html). Its TN3D row lists the preliminary HTML and the Index/Sites pair but no separate DOCX filename or direct attachment URL. This does not prove the page-level DOCX link is absent; its exact destination remains unresolved.

## 7. Source citations and access record

- Index source and original 223 / 217 count statements: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3D-Quality/Index-TN3D.html
- Sites source, May 2022 revision note, description policy, and TN3D-132 duplicate note: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3D-Quality/Sites-TN3D.html
- WTSP project index's May 2022 TN3D revision summary: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-index.html

This is a historical source re-access and count audit. It is not a full data import or a current assessment of the listed websites.


## 8. Clarification: the stated 140-site World Catalog total

The simplified statement “140 sites (evaluated as ◎○□)” matches the arithmetic of the Index's stated World Catalog section totals: 16 + 38 + 86 = 140. However, the section headings retain the earlier grade totals, while the page was subsequently revised in 2022 and visibly moves records between sections (for example TN3D-06, -13 and -14). Therefore, the arithmetic confirms the stated 140 total but does **not** establish the current rendered row count of each revised section. A complete row-by-row inventory is still required to count the current displayed rows and determine whether any rows are omitted, duplicated or moved. The seven rows in the separate deleted table must be counted separately from the active World Catalog rows.

This does not resolve the distinct 223-vs-217 survey-stage gap. The 223 value is the stated Yahoo Japan search-result count; 217 is the sum of the initial grade allocations and also the sum of the interim grade allocations. The 140 value is the stated interim ◎/○/□ World Catalog subset. These are three different measures and must not be conflated.

**Evidence checked:** Index lines 19–29 (223 and initial grades), 96–115 (interim grades), 130–136 (140-site simplified statement), 141–142, 160–162 and 211–213 (section headings), plus the visible 2022 evaluation changes. Source: [TN3D Index](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3D-Quality/Index-TN3D.html).


## 9. Official source-document register cross-check

The WTSP [World Source Documents](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html) page (Toru Nakagawa; latest update 2 April 2023) describes the source-document workflow and lists the TN3D preliminary HTML file plus the published Index-TN3D.html / Sites-TN3D.html set. It does not list a separate TN3D DOCX filename or direct attachment URL. This is corroborating provenance for the HTML pair, not evidence that the page-level “Download the .docx file” link is absent. The exact DOCX destination remains unresolved; no guessed filename or URL has been used.


## 8. Completed full visible Index/Sites transcription — 29 November 2026

The complete visible primary-host source pair has now been extracted into separate historical datasets:

- `data/historical-records/tn3d/index-tn3d.jsonl`: 139 visible Index rows, preserving source row order, code labels, raw evaluation strings, metadata, notes, raw cells and raw row HTML.
- `data/historical-records/tn3d/sites-tn3d.jsonl`: 140 visible Sites anchors/description blocks, preserving source line text, description HTML, block HTML, attribution and source order.
- `data/historical-records/tn3d/extraction-manifest.json` and `extraction-report.md`: exact code crosswalk and declared count statements.

**Verified cross-page result:** 139 codes match; TN3D-132 appears only on the Sites page. This is the exact code-level discrepancy already highlighted in the earlier re-access audit: the Sites page includes TN3D-132 with an explicit deletion/duplicate note, while the Index visible table omits it. The Index's 140-site simplified World Catalog statement corresponds to the 140 visible Sites anchors, while the Index table contains 139 visible rows.

The 2019 Yahoo search result total is 223 and the initial evaluation subtotals add to 217 (a six-result gap). This is separate from the 139/140 Index/Sites code discrepancy. The two discrepancies must not be conflated.

No records were inferred to fill the missing Index row. The original Index and Sites HTML response bodies remain preserved separately at `data/source-captures/tn3d/20261129T030225Z/`. The prior targeted cross-reference subsets remain unchanged.
