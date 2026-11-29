# Original WTSP source corpus: inventory and acquisition plan

## 1. Why the source corpus matters

The published World Indexes are not the only historical data. Toru Nakagawa's source-document register describes the underlying country-team and survey-case manuscripts from which the World Catalogs were assembled. These are essential for reconstructing provenance, descriptions, duplicates and the history of editorial decisions.

The source-document page was last updated 2 April 2023. It groups source material into:
1. Contributions from country teams.
2. Top-down survey cases for TRIZ sites (TN2 series).
3. Top-down survey cases for Around-TRIZ sites (TN3 series).
4. Special Interest Group (SIG) contributions, mostly Around-TRIZ.
5. Optional full site introductions submitted by site owners.

The main WTSP Project Index page was updated 15 May 2024 and contains 2023–2024 activity/news. This is later than the World Catalogs Top Page's 2022 active catalog version. Do not confuse a later project news update with a later full World Catalog edition.

## 2. Original source-document workflow

Nakagawa describes source manuscripts as two paired deliverables from each team/case:

### A. Site descriptions
- Submitted in DOCX and HTML.
- Start with a description of the team/case: scope, discovery method, information collected, classification/arrangement and evaluation approach.
- Then provide individual site descriptions.
- Each site description has an anchor point.
- The header corresponds to the Index Table and may contain more information.
- Brief introduction typically 3–10 lines.
- The one-page WTSP Standard Form may be converted from DOCX to HTML and included.
- A closer owner-written description (c) may be a separate HTML or PDF file linked from the site-description file.

### B. Index table
- Submitted in XLSX and HTML.
- Acts as the key for categorizing/rearranging sites across multiple teams/cases.
- Must follow the prescribed field order and simple cell structure (no merged cells).
- Each site code should link to its corresponding site-description anchor.
- Hyperlinks should be tested before submission.

The 2020 print-catalog format copies the descriptions behind the index in a combined document. The original source documents remain a distinct layer from the generated World Indexes and Print Catalogs.

## 3. Five publication stages

A June 2023 editor's note on the source-document page defines five stages for source data:
1. Initial survey.
2. Preliminary manuscript.
3. Completed manuscript.
4. Published source data.
5. Published World Catalog.

The project also provides a separate index page for unfinished manuscripts so that early-stage material is not lost. The exact current inventory of unfinished records must be captured separately; do not assume the published source-document register contains every in-progress survey.

This five-stage process maps naturally to our workflow, but our internal status names must remain explicitly identified as project terminology unless they exactly reproduce the original labels.

## 4. Published source-document groups identified on the 2023 register

### Country teams

| Team code | Country/region | Editor shown | Source set / date |
|---|---|---|---|
| JP | Japan | Toru Nakagawa | Index-JP.html, Sites-JP.html; Jul 2019 |
| CN | China P.R. | Runhua Tan | Index-CN.html, Sites-CN.html; Aug 2019 |
| MY | Malaysia | Eng Hoo Tan | Revised Index-MY.html, Sites-MY.html; May 2023 |
| RUL | Russian region | Michael Orloff | Index-RUL.html, Sites-RUL.html; Aug/Sep 2019 |
| UK | United Kingdom | Toru Nakagawa | Index-UK.html, Sites-UK.html; Mar 2022 |
| DE | Germany | Toru Nakagawa | Index-DE.html, Sites-DE.html; Dec 2022 |

This is the set shown in the visible country section of the register, not a claim that only six country contributions ever existed.

### TRIZ survey cases (TN2)

| Case code | Survey scope | Listed source set | Date |
|---|---|---|---|
| TN2A | TRIZ, English, worldwide | Index-TN2A.html, Sites-TN2A.html | Jul–Sep 2019 |
| TN2F | TRIZ, English, USA | Index-TN2F.html, Sites-TN2F.html | Jul 2019 |

### Around-TRIZ survey cases (TN3)

| Case code | Survey scope | Listed source set | Date |
|---|---|---|---|
| TN3A | Creative thinking methods, English, worldwide | Index-TN3A.html, Sites-TN3A.html | Jul–Aug 2019 |
| TN3A2 | Creative thinking methods, English, worldwide | Index-TN3A2.html, Sites-TN3A2.html | Jul–Sep 2019 |
| TN3B | Creative/innovative/systematic problem-solving methods, English, worldwide | Index-TN3B.html, Sites-TN3B.html | Jul–Sep 2019 |
| TN3C | Innovation process/strategy/method/management/technology, English, worldwide | Index-TN3C.html, Sites-TN3C.html | Jul–Sep 2019 |
| TN3D | Quality/value/cost/productivity methods and applications, English, worldwide | Index-TN3D.html, Sites-TN3D.html | Sep 2019 |
| TN3E | Patent/IP analysis/protection/circumvention/mapping/strategy, English, worldwide | Index-TN3E.html, Sites-TN3E.html | Sep 2019 |

### SIG contributions

| Case code | Scope | Contributor | Date |
|---|---|---|---|
| X1BZ | Business-oriented sites | Carol Augustin | Mar 2020 |
| X2TL | Tools | Bill Fowlkes | May 2020 |

### Optional full site introductions

The register lists individual site-level introductions with original site codes, grades, roles, names, URLs, source catalogs, writers and dates. Examples include JP-01, RUL-01, MY-01, JP-10, TN2F-06, TN2F-07 and DE-03. These are separate artifacts linked to a source observation and may be owner-authored or contributed by another named writer. Preserve the author and date exactly.

## 5. Critical implication for the two-layer model

The source corpus requires at least three connected levels:

1. **Source artifact** — a specific Index, Sites description file, form, PDF, spreadsheet, or owner introduction, including team/case and version.
2. **Historical source record** — one site row/description within that artifact, preserving source code and exact historical values.
3. **Current canonical site** — a normalized, currently verified website entity, potentially linked to multiple historical source records.

A Team/Case is not itself a website and must not be used as a canonical site ID. A site code such as TN3B-64 is a source-record identifier within a survey case, not a global website identity.

The source artifact manifest should capture:
- artifact ID and title;
- source team/case code;
- country/region or survey scope;
- contributor/editor;
- artifact type (index, descriptions, standard form, close introduction, PDF, etc.);
- original file name and format;
- source URL;
- submission/revision date;
- publication stage;
- capture date and checksum;
- access status and capture fidelity.

## TN2A original preliminary B3-News page

The original B3-News page is separately registered as S35 and `src-tn2a-pre2a-b3-html-2019`. It confirms 62 visible HTML rows against the declared 81 top-ranked sites. Its explicit DOCX link target, `SearchTRIZ-Yahoo-World-inEnglish-190315A.docx`, has now been acquired byte-for-byte (41,107 bytes; SHA-256 recorded in `data/source-captures/unarchived-binary/20261129T040029Z/capture-manifest.json`). The catalog-folder copy remains a separate source artifact; full row-by-row comparison is still pending.

## TN2A final source pair

The final Index-TN2A.html and Sites-TN2A.html pages have been found through the published A1 index's explicit site-code links. The 49 visible index rows and 49 site-description anchors are captured separately. The source declares 6 ◎, 15 ○, 24 □, 3 neglected and 2 later-inserted entries (50 total), but only 49 rows are visible; one □ row remains unresolved. A cross-source arithmetic comparison suggests this may be the same underlying □ record not visible in the preliminary HTML: 28 visible preliminary □ rows minus five later reclassifications equals 23 visible final □ rows, while 29 declared minus five equals the final header's 24. This is a plausible reconciliation, not an identified record. Six site records contain narrative text; the Sites page editor note says descriptions were not documented well because survey coverage was prioritized. See [TN2A final import quality report](research-reports/tn2a-final-import-quality-2026-11-29.md).

## TN2F preliminary survey source (2019)

The original 2F preliminary HTML page has now been recovered at the verified WTSP B3-News2019 URL. It contains all 68 rows: 6 ◎, 11 ○, 27 □ and 24 △. All 68 are captured separately in `data/historical-records/tn2f/preliminary-2f-2019.jsonl`. This artifact assigns no TN2F-## codes, so the historical records retain `original_site_code: null`. The companion DOCX link is visible but the binary remains unacquired. See the TN2F full visible-pair quality report for the relationship between this preliminary survey and the later 44-row Index/Sites pair.

## TN2F preliminary survey — 2020 catalog-folder copy

A second rendering of the preliminary 2F page is stored in the TN2F catalog folder and reports a 2 May 2020 update. Its 68 rows are preserved separately in `data/historical-records/tn2f/preliminary-2f-2020-copy.jsonl`. A rendered-table comparison with the 2019 B3-News version identifies a URL-scheme difference for Ideation International (TN2F preliminary row 4). Raw HTML and DOCX binaries remain unacquired.

## TN2F full visible source pair

All 44 visible Index rows and 44 matching Sites anchors (TN2F-01 through TN2F-44) are transcribed into separate historical datasets. Seven description-bearing Sites entries (-04, -06, -07, -11, -12, -15 and -29) now have source-text transcriptions in their historical records; seven non-verbatim editorial summaries remain separately stored under D-017. The 68-site aggregate includes 24 △ country-worthy candidates not displayed in the paired ◎/○/□ World Catalog tables. Visible sections contain 7 ◎, 10 ○ and 27 □ (44 total), while the top summary says 6 ◎ and 11 ○; both source statements are preserved. The TN2F-06/-07 forms and close introductions, companion DOCX and raw-HTML field diff remain outstanding. See [TN2F full visible-pair import quality report](research-reports/tn2f-full-import-quality-2026-11-29.md).

The earlier six-record TN2F cross-reference subset remains preserved as a separate research product. TN2F-10 is labeled SlideShare but carries the IET domain; TN2F-11 is labeled GoodReads but carries the Routledge domain. These are source anomalies, not corrected URLs.
## TN3C/TN3D/TN3E cross-reference subsets

Eight TN2A source references have been followed into TN3C, TN3D and TN3E: LinkedIn, Research Gate, Wikipedia, YouTube, Amazon, ScienceDirect, ToolsHero and NCBI. Eight Index records, eight Sites records and nine directional cross-reference relationships (including one reverse-source mismatch assertion) are captured. The original www.osaka-gu.ac.jp Sites pages are now accessible; eight editorial non-verbatim summaries are stored in data/research-notes/tn3cde-site-description-summaries.jsonl. Existing raw historical descriptions remain separate.

## TN3B cross-reference subset

The TN2A final index references TN3B-04 (SlideShare), TN3B-07 (The TRIZ Journal), TN3B-35 (SpringerLink) and TN3B-75 (Emerald Insight). These four records have been captured from both TN3B Index and Sites pages, with four source-level cross-reference relationships. This is a targeted subset only. See TN2A–TN3B cross-reference report (research-reports/tn2a-tn3b-cross-reference-capture-2026-11-29.md).

## TN2A preliminary/final comparison

The 62 visible preliminary 2A rows and 49 visible final TN2A rows have been compared using normalized hostnames (scheme/www/embedded whitespace removed for comparison only): 47 matches, 15 visible preliminary-only △ records, and two later-inserted final records (TN2A-47 and TN2A-48). The 47 matches are stored in data/relationships/tn2a-preliminary-to-final-crosswalk.jsonl. The preliminary page declares 81 top-ranked sites, leaving 19 rows not visible (1 □, 18 △). The missing preliminary □ may be the same underlying record implied by the final Index's one-row □ discrepancy; this is a plausible arithmetic reconciliation, not a verified identity. See [TN2A preliminary-to-final comparison report](research-reports/tn2a-preliminary-final-comparison-2026-11-29.md). This comparison does not merge or delete source records.

## TN2A preliminary survey artifact

The Source Documents register lists the later final pair `Index-TN2A.html` / `Sites-TN2A.html`. The original preliminary B3-News page is now separately registered as S35, in addition to the catalog-folder copy used for the 62-row capture. The original page declares 81 top-ranked sites (6 ◎, 13 ○, 29 □, 33 △), but only 62 rows are visible in the accessible table (6 ◎, 13 ○, 28 □, 15 △); 19 rows are not exposed. The linked DOCX target is verified as SearchTRIZ-Yahoo-World-inEnglish-190315A.docx (S34) but could not be downloaded. See [TN2A preliminary import quality report](research-reports/tn2a-preliminary-import-quality-2026-11-29.md).

## 6. Acquisition priorities

Acquire and validate source materials in this order:

### Priority 1 — World catalog source-document register
Capture the full source-document register and all its linked artifact metadata. It is the map of the corpus.

### Priority 2 — Representative complete pairs
The Japan pair (26/26 rows and anchors) and the TN2F visible pair (44/44 rows and anchors) are now transcribed at the HTML metadata level. Continue with:
- complete narrative/form transcription for TN2F;
- an Around-TRIZ survey case (TN3B or TN3D);
- binary DOCX/XLSX acquisition and checksum comparison where source links permit.

This tests whether fields, anchors, codes, descriptions and role classifications are consistent across source types.

### Priority 3 — Remaining published pairs
Inventory every listed Index and Sites file, preserving source case and version. Do not deduplicate at file-capture stage.

### Priority 4 — Owner close introductions
Capture optional full introductions as independent linked artifacts, retaining language, writer, date and source site code.

### Priority 5 — Unfinished source manuscripts
Inspect the separate unfinished-source index and preserve all five-stage statuses. These may represent valuable candidates not present in the published World Catalog.

### Priority 6 — Print catalogs and historical archives
Capture PDFs and prior editions to understand changes between publication versions. Do not use a print catalog as a substitute for the original source index and descriptions where the source pair is available.

## 7. Verified pilot source pair: Japan (JP)

The Japan team source pages are directly discoverable and their URLs have been verified:
- Index: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Index-JP.html
- Site descriptions: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Sites-JP.html

The index page identifies its original companion files as Index-JP.xlsx and Sites-JP.docx. The HTML pages expose the historical row structure and description content. The first pilot record, JP-01, was expanded on 29 Nov 2026 into a complete 26-row transcription of Index-JP.html (12 A/TRIZ and 14 C/Around-TRIZ). See the [Japan index import quality report](research-reports/jp-index-import-quality-2026-11-29.md). The matching Sites-JP.html page now has 26 site-anchor records (12 A/TRIZ and 14 C/Around-TRIZ), with narrative descriptions transcribed from the rendered HTML and the JP-01 and JP-10 standard forms captured. The Index-JP/Sites-JP pair is therefore transcribed at the HTML level; the original XLSX/DOCX companion binaries remain unacquired and no binary checksums/comparison are available. See the [Japan index import quality report](research-reports/jp-index-import-quality-2026-11-29.md) for the source-by-source differences and remaining limitations. The matching current canonical record is deliberately marked `candidate` with operational status `unknown` and no current verification date.

This pilot demonstrates the separation of historical values from current facts. It is not a claim that the full Japan source pair or original XLSX/DOCX binaries have been archived. Those binaries still need verified retrieval and checksum capture.

## 8. Access and capture limitations

The source-document page itself is accessible and lists many source filenames, but some visual link controls are rendered as image buttons and were not retrievable through the current web extraction interface. Directly guessing file paths is not acceptable. Each artifact must be opened through a verified link or otherwise verified from the original page before capture.

The page lists file formats and names; that listing is not proof that every linked file has been successfully downloaded or parsed.

## 9. Sources

1. Toru Nakagawa, *Source Documents of the World WTSP Catalogs*, latest update 2 Apr 2023: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html
2. Toru Nakagawa, *WTSP Project Index Page*, latest update 15 May 2024: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-index.html
3. Toru Nakagawa, *Current Working Manuscripts of WTSP Catalogs*, latest update 30 Jun 2020: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-A7-WorkingManuscripts.html
4. Toru Nakagawa, *World WTSP Catalogs: Top Page*, active catalog version updated 17 Aug 2022: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-Catalog-TopPage.html


## Optional owner close introductions — seven source artifacts

The 2023 Source Documents register lists seven optional close introductions: JP-01, RUL-01, MY-01, JP-10, TN2F-06, TN2F-07 and DE-03. All seven links have now been followed and their rendered pages reviewed. Their source metadata and editorial non-verbatim summaries are stored separately in `data/research-notes/owner-site-introduction-summaries.jsonl`; the corresponding artifact records are in `data/source-artifacts.jsonl`, and source-register entries S36–S41 point to the five newly registered HTML pages plus the DE-03 PDF.

These contributions are not homogeneous. JP-01 is an editor-authored selected-articles overview; JP-10 combines third-party and owner-authored Japanese material; RUL-01 includes the Foundation's reference-work and access statement; MY-01 adds a 2023 progress update and annual-report reference; TN2F-06 is a practical tool/learning introduction; TN2F-07 is a presentation on TRIZ promotion and services; DE-03 is an owner-authored Modern TRIZ essay. Preserve authorship, language, date and component boundaries.

The DE-03 HTML page links to a revised PDF dated 25 Jan 2024. The PDF exposes 28 pages through browser text extraction, whereas the source-document register describes it as 26 pages. This discrepancy is retained. The binary has not been downloaded or checksummed. All seven source pages remain partial captures rather than archived raw files. See [owner close-introduction capture report](research-reports/owner-site-introduction-capture-2026-11-29.md).


## Separate unfinished-source-manuscript index (latest header update 15 May 2024)

The WTSP source-document page points to a separate index created to prevent loss of manuscripts still moving through the five publication stages. The index is later than the 2 Apr 2023 Source Documents register and contains 19 visible manuscript entries: 2 at Stage 1, 11 at Stage 2, 3 at Stage 3 and 3 at Stage 4. The visible Stage 5 section contains no entries. This is a separate historical inventory; it must not be merged into the published Source Documents list as if every manuscript had reached publication.

The 19 entries include multiple versions of Taiwan work, a preliminary and a later Stage 3a South Korea manuscript, a revised Russian-language-region manuscript still awaiting integration, and Stage 4 Malaysia/Germany/UK work. Exact stage labels and source statements are preserved in `data/source-register/unfinished-manuscripts-2024.jsonl`; the dedicated schema is `schemas/unfinished-manuscript-register.schema.json`. The source page header reports 15 May 2024, while the rendered footer reports 22 Oct 2023. Image controls conceal the underlying manuscript link destinations in the current text extraction, so no child URLs are guessed. See [the capture report](research-reports/unfinished-manuscripts-register-2026-11-29.md).


## South Korea TRIZ manuscript — Stage 3a (May 2024)

The separate unfinished-manuscript index lists a South Korea Stage 3a manuscript by Min-Gyu Lee, dated 16 Apr and 14 May 2024. The combined source page was recovered on the original www.osaka-gu.ac.jp host after the ogjc mirror timed out. It contains preparation history, Index Table v1.2 and site descriptions. All 26 index rows and 26 matching site-description entries have been captured in `data/historical-records/kr/`.

The source codes run KR-01–KR-13 and KR-15–KR-27; KR-14 is not present and has not been invented. The index's current leading evaluation distribution is 4 ◎/◎L, 11 ○/○□, 8 □ and 3 △. Composite source strings are preserved. The source history's v0.7 statement (28 sites) conflicts with the listed component additions (8 + 6 + 24 = 38); both are retained as a source inconsistency. Site-description prose is represented by short non-verbatim summaries; raw description text was not copied wholesale. See [South Korea Stage 3a capture report](research-reports/kr-stage3a-import-quality-2026-11-29.md).


## South Korea Stage 2b v0.7 — provenance and access status

The February 2023 Korea v0.7 draft is not publicly available as a complete workbook in the sources reviewed. The 2023 WTSP Forum records Lee's correspondence and explicitly says not to upload v0.7 before permission from site owners/key persons; it also notes that email addresses were removed from the shared attachment. The forum refers to an attached edited Word file and an Excel workbook, but their destinations are not exposed in the rendered page. A public March 2023 infographic summarizes the issues but is not the catalog itself.

The v0.7 count is inconsistent across public sources: 25 in the unfinished-manuscript index; 27 in the ETRIA TFC 2023 slide; 28 in the Stage 3a history; and 38 when the same history's additions (8+6+24) are summed. These statements are preserved separately in `data/research-notes/kr-stage2b-provenance-2023.jsonl`; none is treated as authoritative. See [the provenance report](research-reports/kr-stage2b-provenance-2023-2026-11-29.md).


## Taiwan TRIZ manuscript — Stage 3a (latest update 30 January 2024)

The combined Taiwan manuscript page contains preparation history, an Index table and Site Description forms. It was posted 16 July 2023 and reached Stage 3a on 30 January 2024 after Youn-Jan Lin contributed four further site descriptions. The capture contains 33 visible Index rows (11 World Catalog entries and 22 △ Country Catalog entries) and 11 Site Description forms. Seven descriptions are attributed to Ming-Hung Sung; four are attributed to Youn-Jan Lin.

The source counts conflict across publications: the July 2023 note says 7+25; a February 2024 LinkedIn announcement says 11+19; the visible Stage 3a Index table contains 11+22; the unfinished-manuscript index says 12+22. TW-48's Site Description Form body prints TW-15. These discrepancies remain unresolved. Index metadata is transcribed; Site Description prose is summarized non-verbatim. See [Taiwan Stage 3a capture report](research-reports/tw-stage3a-import-quality-2026-11-29.md).


## Taiwan Stage 3a — integration status in published World Catalog components

The Taiwan Stage 3a source manuscript (updated 30 Jan 2024) was checked against the accessible A World TRIZ Catalog components. No TW- code appears in A1 (latest update 22 Aug 2021), A2 (1 Dec 2020) or A2P (22 Aug 2021). The A parent page marks A3 (the □ Extended Index) and A3P as under construction. The World Catalog Top Page's current-active-version note says 17 Aug 2022, while its footer says 2 Apr 2023.

The evidence therefore supports that the Taiwan Stage 3a manuscript has not been integrated into the published A1/A2/A2P components inspected. This is not proof that no unpublished or later integration file exists. In particular, the □ integration path remains unresolved while A3 is under construction. See the [Taiwan Stage 3a capture report](research-reports/tw-stage3a-import-quality-2026-11-29.md) and machine-readable observations in `data/research-notes/tw-stage3a-world-integration-check.jsonl`.


The Taiwan Stage 3a count claims are recorded separately in `data/research-notes/tw-stage3a-count-reconciliation.jsonl`, including Toru Nakagawa's 4 Feb 2024 LinkedIn announcement (11 World Catalog + 19 △), the visible Stage 3a Index table (11 + 22), the July 2023 editor note (7 + 25) and the unfinished-manuscript index (12 + 22). Source S53 preserves the LinkedIn announcement. No claim is treated as canonical.


## Malaysia TRIZ Sites — Stage 4b source pair

The Malaysia source manuscript is listed at Stage 4b in the unfinished-manuscript index. The revised Index-MY.html contains 18 records (MY-01–MY-18), last updated 27 Apr 2023. The Sites-MY.html page contains five visible descriptions (MY-01, MY-02, MY-05, MY-06 and MY-07) and its footer says last updated 6 Jun 2020. Its editor note claims six ◎○□ records, while the actual page contains five and the Index has one ◎ plus four □. This count mismatch is preserved.

The 2023 Source Documents register says both Index-MY and Sites-MY were revised by 7 May 2023, but the Sites page's own version metadata still says 2020. The separate MyTRIZ full Site Introduction is updated 27 Apr 2023 and includes the 2022 Annual Report; it must not be conflated with Sites-MY.html. See [Malaysia Stage 4b capture report](research-reports/my-stage4b-import-quality-2026-11-29.md).


## Malaysia Stage 4b — World Catalog integration check

A2 and A2P both include MY-01 (◎). Searches of their rendered pages did not find MY-02, MY-05, MY-06 or MY-07 (the four □ sites). The A parent page marks A3/A3P under construction. Thus the Malaysia source set has evidence of partial Stage 5 integration for MY-01, while the four □ entries are not evidenced as integrated into a published A3 component. The 13 △ entries remain country-catalog material. Machine-readable comparison: `data/research-notes/my-stage4b-world-integration-check.jsonl`; see [Malaysia Stage 4b report](research-reports/my-stage4b-import-quality-2026-11-29.md).


## Germany TRIZ/Around-TRIZ country manuscript — Stage 4b (Dec 2022)

The Germany manuscript page (posted 16 Dec 2022, updated 29 Dec 2022) combines 19 TRIZ sites in Germany (DE-01–19), 17 Around-TRIZ sites (DE-20–36), 16 sites found outside Germany (DEx-01–16), extensive site descriptions and a separate neglected-sites table. The 52-row Index is captured in `data/historical-records/de/index-de-2022.jsonl`; all 52 description blocks have now been transcribed with raw source HTML in `data/historical-records/de/sites-de-2024.jsonl`. The 14-row neglected-sites table is separately captured in `data/historical-records/de/neglected-sites-2022.jsonl`.

Nakagawa states that duplicate checking for sites imported from other WTSP survey cases had not been completed on 15 Dec 2022. DE-03, DE-12 and DE-29 are described as manually inserted because they were missing from the survey. DEx records are out-of-Germany observations and must not be merged as German sites. See [Germany Stage 4b index capture report](research-reports/de-stage4b-index-capture-2026-11-29.md).


The Germany manuscript's separate neglected-sites table contains 14 visible rows, now captured in `data/historical-records/de/neglected-sites-2022.jsonl`. These rows have no source site codes and the source omits their descriptions; they remain separate from the 52-row main Index. See [the neglected-sites capture report](research-reports/de-neglected-sites-capture-2026-11-29.md).


## UK TRIZ and Around-TRIZ source pair — Stage 4b (2022)

The published Index-UK page has 79 table rows: 29 UK-coded entries (15 TRIZ, 14 Around-TRIZ) plus 50 rows carrying external TN2A/TN2F/TN3 codes. The 29 local UK records and their 29 Sites-UK historical description records are captured separately. The 26 concise non-verbatim editorial summaries (164 words total) are stored in `data/research-notes/uk-site-description-summaries.jsonl`, outside the historical raw records. The external-code rows are captured separately as cross-catalog occurrences; they are not merged into UK identities.

Index-UK was updated 16 Dec 2022; Sites-UK footer says 2 Mar 2022. Several evaluation/role differences between the components are preserved. See [UK Stage 4b capture report](research-reports/uk-stage4b-source-pair-capture-2026-11-29.md).


The 50 external-code rows in published Index-UK are now captured separately in `data/relationships/uk-index-cross-catalog-occurrences-2022.jsonl` (9 TRIZ and 41 Around-TRIZ). These are cross-catalog occurrences, not new UK site entities; repeated rows and original TN2A/TN2F/TN3 codes are preserved. Exact-code resolution now links 49 of 50 occurrences to 48 unique captured records; TN3A-04 remains unresolved. See [the cross-catalog occurrence report](research-reports/uk-index-cross-catalog-occurrences-2026-11-29.md).


The 50 external UK Index occurrences have been resolved against the historical records currently captured in the repository. Forty-nine occurrences map to 48 unique records; TN3A-04 remains unresolved as an exact coded target. A preliminary no-code TN3A MindTools row is captured and linked as a candidate by exact name and URL. Exact-code matches only; no canonical identity merges. See [UK cross-catalog resolution report](research-reports/uk-index-cross-catalog-resolution-2026-11-29.md).


## TN3A2 Creative Think Method — targeted cross-reference capture

The TN3A2 World Index (194 sites; latest update 31 May 2022) has two targeted records imported: TN3A2-14 (Skills You Need) and TN3A2-22 (Mind Tools), both relevant to UK Index cross-references. The full TN3A2 index remains unimported; see [targeted capture report](research-reports/tn3a2-14-targeted-capture-2026-11-29.md).


## MindTools cross-catalog identity candidate

UK Index-UK and the TN3A2 Index explicitly cross-reference MindTools codes TN3A-04, TN3A2-22, TN3B-34 and TN3D-43. Their names and mindtools.com URLs match. This is recorded as a strong same-site candidate only; TN3B-34 and TN3D-43 now have targeted captured records; TN3A-04 remains uncaptured as an exact code record; a preliminary no-code TN3A MindTools row is linked as candidate evidence. No canonical identity merge is assigned. See [candidate analysis](research-reports/mindtools-cross-catalog-identity-candidate-2026-11-29.md).


### TN3B cross-reference subset update (2026-11-29)

The targeted TN3B Index subset now contains ten records: four previously captured from TN2A cross-references and six added from the UK Index audit (TN3B-34, -30, -59, -45, -78, -77). The latter four include deleted-from-World-Catalog records; TN3B-77 also has a UK-vs-USA location discrepancy between the UK and TN3B indexes. This remains a partial TN3B import; see the [UK cross-catalog resolution report](research-reports/uk-index-cross-catalog-resolution-2026-11-29.md).


### TN3C cross-reference subset update (2026-11-29)

The targeted TN3C Index subset now contains 18 records: two earlier captures plus 16 records added from the UK Index audit. Four records (TN3C-22, -21, -63 and -101) have evaluation-history differences versus the UK Index. The registered ogjc host timed out; the same Index page on the www.osaka-gu.ac.jp host was opened successfully. Full TN3C import remains pending; see the [UK cross-catalog resolution report](research-reports/uk-index-cross-catalog-resolution-2026-11-29.md).


### TN3D cross-reference subset update (2026-11-29)

The targeted TN3D Index subset now contains seven records, including TN3D-04 (Project Smart) and TN3D-43 (MindTools) added from the UK Index audit. TN3D-43's current source note includes TN3A2-22 and TN3B-34; the older UK Index points to TN3A-04 and TN3B-34. The TN3D import remains partial. See the [UK cross-catalog resolution report](research-reports/uk-index-cross-catalog-resolution-2026-11-29.md).


### TN3E cross-reference subset update (2026-11-29)

The targeted TN3E Index subset now contains 13 records: one earlier capture plus 12 added from the UK Index audit. TN3E-45 and TN3E-54 are in the source's deleted-from-World-Catalogs section with `△←□`, while the UK Index retains `□`. TN3E-53 also has an evaluation transition. The full TN3E import remains pending; see the [UK cross-catalog resolution report](research-reports/uk-index-cross-catalog-resolution-2026-11-29.md).


## TN3A preliminary MindTools source

A targeted row from the 14 May 2019 preliminary TN3A HTML survey is captured without assigning a code not shown in that source. It lists MindTools at the same exact URL as the later UK Index TN3A-04 row. This supports a candidate linkage, not exact-code resolution. The detailed DOCX is now preserved byte-for-byte (106,297 bytes; SHA-256 recorded in `data/source-captures/unarchived-binary/20261129T040029Z/capture-manifest.json`) and structurally extracted into 577 paragraphs and 68 preliminary candidate records; its source count discrepancy (117 stated vs 68 visible + 40 omitted, a nine-site gap) remains unresolved. See [MindTools candidate analysis](research-reports/mindtools-cross-catalog-identity-candidate-2026-11-29.md) and the TN3A extraction notes in the dated coverage matrix.


## Dated source-capture coverage matrix

The repository-wide case/file coverage snapshot is maintained in [Source-capture coverage matrix — 29 Nov 2026](research-reports/source-capture-coverage-matrix-2026-11-29.md). It distinguishes paired captures, partial pairs, targeted cross-reference subsets, preliminary-only material and outstanding source gaps.


## MY and TW Sites subset reconciliation

The MY and TW Sites page counts are description-form subsets of their Index pages, not simple missing-row gaps. MY's five forms correspond to its one ◎ and four □ records; the 13 △ entries have no forms, although the editor note says six top entries (one-count discrepancy). TW's 11 forms match its 11 World Catalog entries; 22 △ Country Catalog entries have no forms. Other TW source versions report 12+22 and 11+19, and the TW-48 form body prints TW-15. See [MY/TW reconciliation report](research-reports/my-tw-sites-subset-reconciliation-2026-11-29.md).


## Germany Sites-DE source discovery

A separate Sites-DE page is verified and registered (S63). Its editor note states that it contains descriptions for DE-01–36 and DEx-01–16 (52 codes), matching the 52-row DE Index dataset. The page has not yet been transcribed into a Sites JSONL. See [DE Sites-DE source discovery](research-reports/de-sites-source-discovery-2026-11-29.md).


## Germany Sites-DE page (2022–2024)

The verified Sites-DE page explicitly covers DE-01–DE-36 and DEx-01–DEx-16 (52 anchors). A companion source-anchor dataset, `data/historical-records/de/sites-de-2024.jsonl`, now records all 52 codes, source locators, Index-record links and description-availability status. It is not a full prose transcription: 46 anchors show narrative text, three show only an editor note, and three have no substantive description text visible. DE-03's owner-contributed Standard Form and close introduction remain separately registered artifacts. See [Germany Sites-DE source-anchor capture report](research-reports/de-sites-anchor-capture-2026-11-29.md).


## X1BZ and X2TL SIG source pairs — captured and transcribed (29 Nov 2026)

The original 2023 Source Documents register explicitly lists two SIG contributions:
- **X1BZ** — Business Oriented, contributed by Carol Augustin, compiled by Toru Nakagawa.
- **X2TL** — Tools, contributed by Bill Fowlkes, compiled by Toru Nakagawa.

Their original source pages and paired Index/Sites pages are now byte-preserved and registered as S79–S84 in `sources/source-register.md`, with SHA-256, byte count, HTTP metadata and exact archive path in `data/source-artifacts.jsonl`.

Structured historical observations are stored separately:
- X1BZ: 2 source rows, 2 Index rows and 2 Sites anchors.
- X2TL: 14 contributed source rows, 7 selected Index rows and 7 Sites anchors. The other seven source observations include five cross-references to existing WTSP codes and two entries evaluated `∆－`; they remain preserved in the source dataset rather than being silently discarded.

The X1BZ business-oriented SIG is mapped to C as an Around-TRIZ extension because the official Source Documents register groups SIG contributions as mostly Around-TRIZ; this is a project mapping, not a claim that the source page printed an explicit A/C label. X2TL rows retain their source category (`TRIZ` or `Around TRIZ`) and are mapped to A or C respectively. The X2TL Index page states that its seven selected entries were not yet included in the World WTSP Catalogs as of 23 May 2020.

The X1BZ and X2TL source observations are not merged with existing TN2A, TN3B, TN3A2, TN3D or RUL records. Their source codes, grades, descriptions and cross-reference relationships remain separate. The X2TL Sites page editor explicitly says its file is only structurally prepared and that roles and introductions still need enhancement; the transcription preserves that limitation.


## CN and RUL country-team source pairs — captured and transcribed (29 Nov 2026)

The original World Source Documents register lists both CN (Runhua Tan) and RUL (Michael Orloff) as country/team contributions. Their Index/Sites pairs are now byte-preserved, registered and transcribed.

- **CN:** 15 Index rows and 15 Sites anchors; all 15 codes match. CN-01 and CN-04 have detailed standard-form descriptions; 13 others are brief records. The Index note states that the 13 entries without detailed descriptions were originally graded ○ and tentatively re-evaluated to □. Preserve the current Index grades and that historical note separately. Two source-location copies of the CN submitted manuscript have different byte counts and SHA-256 values; both are registered as separate artifacts.
- **RUL:** 40 Index rows and 40 Sites anchors; all 40 codes match. The Index and Sites headers say “35 Selected Sites”, but 40 coded rows/anchors are visibly present. All 40 are retained. The Index editor notes that Roles were not filled in the original manuscript and were tentatively filled for ◎/○ entries. Original July 2019 source, August 2020 revision and later outputs-location copy are all preserved as separate artifacts.
- Structured records: `data/historical-records/cn/` and `data/historical-records/rul/`; each contains separate Index and Sites JSONL datasets plus an extraction report.
- Source artifacts: S85–S88 (CN) and S89–S93 (RUL) in `sources/source-register.md`; response hashes, sizes and exact archive paths are in `data/source-artifacts.jsonl`.

These are historical catalog records only. Current homepage status is tracked separately in the listed-site capture register.


## TN3A final Index/Sites pair — recovered (29 Nov 2026)

A final World WTSP Catalog pair for **TN3A — Creative Thinking Methods** is present in the original site archive and is now imported. The earlier matrix statement that no final pair had been identified was incorrect; it confused the preliminary May 2019 survey/DOCX with the later posted catalog Index/Sites pages.

- [Index-TN3A.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3A-CreatThinkMethod/Index-TN3A.html): 20 visible rows, TN3A-01 through TN3A-20.
- [Sites-TN3A.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3A-CreatThinkMethod/Sites-TN3A.html): 20 visible anchors; exact 20/20 code match.
- Raw responses: [Index capture](../data/source-captures/full-mirror-batches/20261129T120917831392Z/resources/www.osaka-gu.ac.jp/a34046314c68-Index-TN3A.html) and [Sites capture](../data/source-captures/full-mirror-batches/20261129T120917831392Z/resources/www.osaka-gu.ac.jp/c50210f2683b-Sites-TN3A.html).
- Structured records: `data/historical-records/tn3a/index-tn3a.jsonl` and `sites-tn3a.jsonl`; source artifacts S94–S95.

The Index editor note reports 117 preliminary search results, with 1 ◎, 4 ○, 15 □, 3 △, 45 － after visiting and 40 quick-evaluated － entries not shown. The World Catalog includes ◎/○/□. The 20 final rows preserve individual composite/uncertain grade strings exactly. The 9-site arithmetic discrepancy (117 versus 68 evaluated plus 40 quick-evaluated) remains unresolved; no missing sites are invented.

The earlier preliminary MindTools observation is now linked to the recovered final record TN3A-04 by exact site name and hyperlink target. TN3A-04 also carries the source note “See TN3D-43”. The preliminary record remains separately preserved; the new final Index row supplies the missing original code.
