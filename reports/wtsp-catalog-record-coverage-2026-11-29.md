# WTSP catalog-record and source-capture coverage — corrected snapshot

**Snapshot date:** 2026-11-29  
**Repository:** `andzi/WTSP`, branch `main`  
**Historical project attribution:** The original World TRIZ & Around-TRIZ Sites Project was initiated and led by Toru Nakagawa. This repository is an independent continuation and reconstruction effort, not an officially endorsed WTSP publication.

> **Correction to the earlier 770-row report:** the 770 figure counted only 13 selected Index datasets. It omitted several case folders, preliminary records, source-only captures and other source relationships. It is not a WTSP-wide total and must not be used as one. This report supersedes that interpretation.

## 1. What this snapshot measures

This is a repository source-coverage inventory based on the [source-capture coverage matrix](../docs/research-reports/source-capture-coverage-matrix-2026-11-29.md), [source corpus inventory](../docs/source-corpus-inventory.md), source register and historical-record datasets.

It distinguishes:
- **Index observations:** rows visible in a particular historical Index or preliminary survey.
- **Sites observations:** anchors, descriptions or forms in the companion source; these are not always one-to-one with Index rows.
- **Other source observations:** preliminary candidates, neglected lists, cross-references, owner introductions and extracted DOCX content.
- **Raw source capture:** original response bodies or files preserved in the repository.
- **Current website capture:** a separate operation that must retrieve and archive the listed site's own homepage/domain content.

None of the historical row counts below is a unique-site count. Repeated sites across source cases are expected and must remain separate historical observations until evidence-based identity resolution.

## 2. Source-case coverage

| Source case | WTSP domain | Index / preliminary observations | Sites / description observations | Other evidence and unresolved points | Current source-record state |
|---|---|---:|---:|---|---|
| DE — Germany | A | 52 (36 DE + 16 DEx) | 52 anchors | 14 neglected; DE-03 owner form/PDF separate | 52 Sites descriptions transcribed with raw HTML blocks; 51 contain narrative text |
| JP — Japan | A | 26 | 26 | Raw HTML enrichment for all 26; five narrative differences retained | All 26 anchors matched; source-to-record differences still need review |
| CN — China | A | 15 | 15 | 13 □ entries noted as originally ○ and tentatively re-evaluated; CN-01/CN-04 detailed forms; two source-document copies differ | 15/15 Index/Sites codes match; source and later output copy retained separately |
| KR — South Korea | A | 26 | 26 | KR-14 absent in source; not invented | 26 descriptions transcribed with raw HTML blocks |
| MY — Malaysia | A | 18 (1 ◎, 4 □, 13 △) | 5 forms | Source note claims six forms, five render; 13 △ remain Index-only | All five visible forms captured source-faithfully |
| TN2A — TRIZ worldwide | A | Final Index 49; preliminary HTML 62 | Final Sites 49 | Preliminary source declares 81 top-ranked; DOCX recovered and preserved; final source implies one missing □ | Final pair code-aligned; preliminary-to-final comparison retained separately |
| TN2F — TRIZ USA | A | Final Index 44; preliminary versions 68 + 68 | Final Sites 44 | 24 △ preliminary-only; top summary grade split differs from visible sections | Final pair code-aligned; both preliminary versions preserved separately |
| TN3A — creative thinking methods | C | Final Index 20; preliminary DOCX 68 evaluated headings | Final Sites 20 | 20/20 codes match; 1 ◎/4 ○/15 □ catalog summary; 117 vs 68 evaluated + 40 quick-evaluated not shown = 9-count gap; TN3A-04 MindTools confirmed | Final Index/Sites imported; preliminary DOCX retained as separate version; cross-reference targets recorded |
| TN3A2 — creative thinking methods | C | 95 | 96 | 95/96 codes match; TN3A2-07 Sites-only; 194 search results vs 170 grade subtotal | Visible Index/Sites pair extracted with raw HTML |
| TN3B — creative/problem solving | C | 97 | 99 | TN3B-09 and -15 Sites-only; 194 search results vs 189 grade subtotal | Visible Index/Sites pair extracted with raw HTML |
| TN3C — innovation process | C | 99 | 99 | 194 search results vs 206 grade subtotal | Visible Index/Sites pair extracted with raw HTML |
| TN3D — quality/value/cost/productivity | C | 139 | 140 | TN3D-132 Sites-only with deletion/duplicate note; 223 search results vs 217 grade subtotal | Primary-host Index/Sites pair extracted with raw HTML |
| TN3E — patents/IP | C | 63 structured records; 62 visible in current Index rendering | 63 | TN3E-20 Sites-only in current Index; preliminary list has 13 △ + 1 △－ visible, 17 － not individually listed; 95/96/92 count discrepancy | Full 63-row Index/Sites datasets retained; source-visible extraction and comparison document 15 field differences |
| TW — Taiwan | A | 33 (11 World + 22 △) | 11 forms | TW-48 anchor/form mismatch (form body prints TW-15); alternate source versions differ | All 11 source-present forms captured with raw HTML |
| UK — United Kingdom | A | Local Index 29 | Sites 29 | 50 external-code occurrences; all 50 now resolve to 49 unique historical records after TN3A-04 recovery | Local pair code-aligned; external cross-references separately retained |
| X1BZ — Business-oriented SIG | C (project mapping) | Source 2; Index 2 | Sites 2 | Carol Augustin contribution; Index says evaluations tentative; unusual raw anchor IDs retained | All three original pages archived; source/Index/Sites datasets imported |
| X2TL — Tools SIG | A + C (row-level source category) | Source 14; Index 7 | Sites 7 | Five source cross-references to existing codes; two ∆－ entries; Index says seven new sites not yet in World Catalogs (May 2020) | All three original pages archived; source/Index/Sites datasets imported |
| RUL — Russian-language team | A | 40 | 40 | Header says 35 selected; 40 coded rows/anchors visible; 10 ◎, 17 ○, 13 □; roles tentatively filled for ◎/○; three source versions preserved | 40/40 Index/Sites codes match; all 40 retained; RUL-01 owner introduction remains a separate source |

**Important:** this table reports source-case coverage, not website-homepage capture coverage. The detailed row-level source records remain in their case-specific JSONL datasets under [data/historical-records](../data/historical-records/).

## 3. Repository-wide source-corpus measures

Current repository inventory at this report revision:
- 19 case folders under `data/historical-records/`;
- 59 historical-record JSONL files;
- 81 source-artifact manifest records, 75 with a `raw_archive.path`;
- 95 source-register entries (S01–S95).

These are repository bookkeeping measures, not counts of websites. A registered artifact is not necessarily a successfully acquired binary, and a raw source-page archive is not the same thing as an archive of a website listed by that page.

## 4. Source gaps and known discrepancies

The current evidence identifies at least these unresolved issues:

1. **Catalog-wide source completeness:** the source-document register includes additional country/SIG/manuscript material beyond the currently tabulated case pairs. CN, RUL, X1BZ, X2TL and TN3A final Index/Sites pairs have now been captured and transcribed. Remaining gaps include TN2A count/DOCX source-version issues and other country/SIG contributions not yet represented. Alternate source versions still require row-by-row comparison where applicable. See the [CN report](../data/historical-records/cn/extraction-report.md), [RUL report](../data/historical-records/rul/extraction-report.md), [TN3A report](../data/historical-records/tn3a/extraction-report.md) and [SIG import report](../docs/research-reports/sig-x1bz-x2tl-import-quality-2026-11-29.md).
2. **TN2A:** 62 visible preliminary HTML rows vs 81 declared top-ranked sites; final Index has 49 visible rows while its section declarations imply 50; one □ identity remains unresolved.
3. **TN2F:** final paired tables contain 44 rows, while the separate preliminary survey versions each contain 68; the 24 △ candidates are not rows in the final paired tables.
4. **TN3A:** final Index/Sites pair has 20/20 matching codes and confirms TN3A-04 MindTools; the preliminary 117/68/40/9 arithmetic gap remains unresolved.
5. **TN3A2/TN3B/TN3C/TN3D/TN3E:** retain the individual source count differences and Index/Sites-only codes shown in the table; do not force counts to reconcile.
6. **Country-team forms:** MY and TW Sites counts are subsets by source design, not missing rows to be invented. JP/KR field-level differences and DE narrative fidelity remain separate review tasks.
7. **Duplicates and repeated sites:** do not merge source observations merely because names or hostnames match. Preserve source-specific codes, grades, values and dates.

## 5. Historical evaluation and classification preservation

Preserve the two original catalog domains:
- **A — World TRIZ Sites**
- **C — World Around-TRIZ Sites**

Keep historical WTSP grade strings verbatim, including ◎, ○, □, △, － and composite/change notations such as L markers and arrows. Never replace historical grades with current editorial evaluations. Any new editorial evaluation must be a separate, dated field.

## 6. The next catalog operation: homepage-level capture

The next unit of work is the **historical site occurrence**, not a crawler batch and not a linked PDF.

For each historical occurrence, the homepage capture register must record:
- historical source-record ID, source case and original site code;
- raw historical site name and URL exactly as recorded;
- normalized candidate homepage URL in a separate field;
- retrieval timestamp, HTTP status and final URL;
- response content type and byte count;
- exact archive path and SHA-256;
- capture result and verification notes;
- whether the capture represents the actual site homepage/domain or only a redirect/error page.

A site occurrence is counted as homepage-captured only after the actual response is checked and the archived bytes are verified. Linked resources must remain in a separate auxiliary artifact register. This operation must be incremental, resumable and traceable to the historical record.

Current interim capture snapshot: 1,082 URL occurrences from the imported Index datasets have produced 773 distinct validated targets; 64 raw occurrences require manual review. The active workflow has processed 520 targets (379 HTML candidates, one HTTP-200 non-HTML response, 140 failures; two response copies have documented Mapbox-token redactions). These are not yet verified live-homepage counts. See the [listed-site homepage capture report and detailed register](wtsp-listed-site-homepage-capture-2026-11-29.md).

## 7. Immediate work queue

1. Complete source-document register reconciliation for all still-unresolved named sources; CN, RUL, X1BZ, X2TL and the final TN3A Index/Sites pair are now imported.
2. Extend the active homepage-capture queue to include the newly imported CN, RUL, X1BZ, X2TL and TN3A URL occurrences after the current 695-target run reaches a durable checkpoint; then reconcile the remaining Index/preliminary datasets.
3. Separate homepage URLs from deep links, malformed URLs, blank URLs and non-website entries; do not silently repair raw values.
4. Capture website homepages in small, checkpointed batches; archive original response bytes and record failures without treating HTTP 200 error pages as success.
5. Publish a site-occurrence status table with direct links to historical source rows and verified archive paths.

**Status:** partial historical source-corpus reconstruction. Catalog-wide source completeness and website-homepage mirror coverage are not yet established.

## 8. Primary source references

- [Original World WTSP Catalogs Top Page](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-Catalog-TopPage.html)
- [Original World Source Documents register](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html)
- [Repository source-capture coverage matrix](../docs/research-reports/source-capture-coverage-matrix-2026-11-29.md)
- [Repository source-corpus inventory](../docs/source-corpus-inventory.md)
- [Repository primary source register](../sources/source-register.md)
