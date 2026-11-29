# WTSP source-capture coverage matrix

**Snapshot:** 2026-11-29  
**Repository:** `andzi/WTSP`, branch `main`  
**Scope:** Historical-record JSONL files present in the repository tree, source-artifact manifest and source register. Counts are file-row counts, not unique canonical sites. Source-artifact counts are registered manifest entries, not proof that every linked binary was downloaded or inspected.

## 1. Coverage by case

| Case | Index / preliminary rows | Sites / description rows | Other captured rows | Source artifacts | Current capture status |
|---|---:|---:|---:|---:|---|
| DE | Index 52 (36 DE + 16 DEx) | Sites anchors 52 (DE-01–36; DEx-01–16) | Neglected 14 | 4 | Index + neglected list + 52-row Sites anchor/availability map captured; description prose not transcribed; DE-03 owner form/introduction separately registered |
| JP | Index 26 | Sites 26 | — | 4 | Paired capture; equal row counts, source-level completeness audit still needed |
| KR | Index 26 | Sites 26 | — | 4 | Paired capture; equal row counts, source-level completeness audit still needed |
| MY | Index 18 (1 ◎, 4 □, 13 △) | Sites 5 (MY-01, -02, -05, -06, -07) | — | 3 | Five forms match all 1 ◎ + 4 □ records; 13 △ entries have no forms. Sites editor note says six, but five render (one-count discrepancy) |
| TN2A | Final Index 49 | Sites 49 | Preliminary HTML 62 | 5 | Final pair code-aligned; preliminary HTML exposes 62 vs 81 declared; linked DOCX remains unavailable |
| TN2F | Final Index 44 | Sites 44 | Preliminary 2019: 68; 2020 copy: 68 | Cross-reference Index 6; description subset 6 | Final pair captured; preliminary versions kept separate; 24 △ records remain preliminary-only |
| TN3A | — | — | Preliminary targeted row 1 (no code) | 2 | Preliminary HTML and linked DOCX byte-preserved; one MindTools row captured without an original code; original coded TN3A Index/Sites pair remains unavailable |
| TN3A2 | 95 visible Index rows | 96 Sites anchors | Complete visible Index/Sites extraction | 4 | Original Index + Sites HTML and linked DOCX preserved; 95/96 codes match; Sites-only TN3A2-07; Index declares 194 search results but evaluation subtotals sum to 170 |
| TN3B | 97 visible Index rows | 99 Sites anchors | Complete visible Index/Sites extraction | 4 | Original Index + Sites HTML and linked DOCX preserved; 97/99 codes match; Sites-only TN3B-09 and TN3B-15; declared 194 search results vs 189 evaluation subtotal |
| TN3C | 99 visible Index rows | 99 Sites anchors | Complete visible Index/Sites extraction | 4 | Original Index + Sites HTML and linked DOCX preserved; 99/99 codes match; declared 194 search results vs 206 evaluation subtotal (12 excess) |
| TN3D | 139 visible Index rows | 140 Sites anchors | Complete visible Index/Sites extraction | 4 | Primary-host Index + Sites HTML and linked DOCX preserved; 139/140 codes match; TN3D-132 is Sites-only; 223 search results vs 217 evaluation subtotal |
| TN3E | Index 63 | Sites 63 | Targeted cross-reference subset 13; full code pair 63 | 5 | Original Index + Sites HTML pair and linked DOCX byte-preserved; 63 Index and 63 Sites historical records structured separately; 48/63 field-level matches and 15 source differences; narrative fidelity remains partial |
| TW | Index 33 (11 World + 22 △) | Sites 11 | — | 2 | Eleven forms match the 11 World Catalog entries; 22 △ entries have no forms. Other source versions claim 12+22 and 11+19; TW-48 form body prints TW-15 |
| UK | Local Index 29 | Sites 29 | External-code occurrences 50; 49 resolved | 3 | Local pair code-aligned; 49/50 external occurrences resolve to 48 unique historical records |

## 2. Aggregate repository snapshot

- 15 case folders under `data/historical-records`.
- 31 historical-record JSONL files.
- 61 source-artifact manifest records (61 unique IDs).
- 63 source-register entries.
- UK external-code relationship set: 50 occurrences, 49 unique codes; 49 occurrences resolve to 48 unique captured records; TN3A-04 remains unresolved as an exact coded record.
- UK Sites editorial summaries are separate from historical raw records: 26 summaries, 164 words total, stored in `data/research-notes/uk-site-description-summaries.jsonl`.

## 3. Interpretation and limits

1. Equal Index/Sites row counts do not by themselves prove field-level completeness. JP and KR still need source-to-record audits.
2. MY and TW Sites counts are subsets of their Indexes, not automatically missing captures: MY's five forms cover its 1 ◎ + 4 □ rows; TW's 11 forms cover its 11 World Catalog rows. Preserve the remaining editor/version discrepancies and TW-48/TW-15 form-code mismatch.
3. DE has an Index and neglected-sites file plus a verified Sites-DE page covering DE-01–36 and DEx-01–16; the 52 Sites description records have not yet been transcribed into JSONL.
4. TN3B/C/D/E datasets are targeted cross-reference subsets, not complete imports. Their row counts must not be presented as full case totals.
5. TN3A has only a preliminary no-code MindTools record; TN3A-04 remains a candidate linkage, not an exact-code resolution.
6. TN2A and TN3A preliminary source count discrepancies and inaccessible DOCX links remain documented in their case reports.
7. Historical evaluations, source locations and naming differences remain source-specific. No canonical identity merge is implied by exact code matching.

## 4. Recommended next capture order

1. **DE Sites description fidelity:** if needed, add separately attributed concise summaries for selected records; do not treat the 52-row anchor map as a full prose transcription.
2. **TN3E source recovery, then full TN3B/C/D Index imports:** TN3E's accessible rendering is incomplete against its own section counts; recover the companion DOCX or a complete authoritative rendering before importing. Then replace targeted-only TN3B/C/D coverage with complete, source-verified imports while preserving existing targeted files and provenance.
3. **TN3A2 extraction:** completed 95 visible Index rows and 96 Sites description anchors; 95 codes match, with TN3A2-07 present only in Sites. The 194 search-result total versus 170 evaluation subtotal remains an unresolved source-level count discrepancy.
4. **TN3A original coded Index recovery:** inspect the registered DOCX if it becomes accessible; the preliminary no-code MindTools candidate is captured, but TN3A-04 remains unresolved.
5. **JP/KR source-to-record audits:** verify row-by-row alignment, source dates, and field completeness.
6. **TN2A preliminary DOCX recovery:** revisit the 19-row gap if the source file becomes accessible.
7. **MY/TW discrepancy follow-up:** resolve MY's six-versus-five editor note and compare TW's 11+22, 12+22 and 11+19 source claims; inspect TW-48/TW-15 without reassigning codes.

This matrix is a dated coverage snapshot, not a claim that the WTSP source corpus is complete.


See the [MY/TW Sites subset reconciliation report](my-tw-sites-subset-reconciliation-2026-11-29.md) for the row-by-row findings and source-version differences.


See the [DE Sites-DE source discovery report](de-sites-source-discovery-2026-11-29.md) for the verified source page and its 52-code coverage statement.


## TN3B–TN3E Index source re-access checkpoint

The primary WTSP HTML Index pages are now reachable for TN3B, TN3C, TN3D and TN3E; TN3C/D/E required switching from the registered ogjc host to the corresponding www host. Full row-level imports remain pending. The source pages expose count arithmetic differences (TN3B: 172 stated vs 171 interim grade total; TN3C: 207 vs 206; TN3D: 223 preliminary vs 217 interim grades, of which 140 are ◎/○/□; TN3E: 95 visited/used vs 92 interim grade total). See [TN3B–TN3E Index source re-access report](tn3bcde-index-source-reaccess-2026-11-29.md).

## TN3E rendered-row visibility audit

The primary TN3E Index is reachable, but the browser-readable rendering exposes 60 rows, omits the separate △ list, and disagrees with several section totals (including 95/96/92 source claims). No full Index dataset has been created; the existing 13-record targeted subset remains unchanged. See [TN3E Index rendered-row visibility audit](tn3e-index-rendered-row-visibility-audit-2026-11-29.md).


## TN3E companion Sites source re-access

The primary Sites-TN3E page is now reachable and registered as S64 / `src-tn3e-sites-html-2022`. It is dated 18 May 2022, while Index-TN3E is dated 31 May 2022. It states that it basically corresponds to the Index and exposes coded records through TN3E-63, including historical description text, evaluation changes and owner-form material. This is complementary evidence, not yet a complete structured import; the 95/96/92 source count discrepancies remain open. See [TN3E Sites companion-source re-access](tn3e-sites-source-reaccess-2026-11-29.md).


The TN3E companion Sites-page code inventory is stored in `data/research-notes/tn3e-sites-code-inventory.jsonl`: 63 rows, 63 unique sequential codes, and all 13 existing targeted Index codes represented. This inventory does not constitute a full field-level import.


## TN3E Sites metadata capture and targeted Index comparison

The full code-labelled Sites sequence TN3E-01–TN3E-63 is now represented in `data/historical-records/tn3e/sites-tn3e.jsonl`. Metadata fields were captured for all 63. Narrative fidelity remains partial: 20 raw-description transcriptions (unverified), 37 summary-only records, and 6 without substantive descriptions. The 13-record targeted Index subset is 13/13 code-matched; 10 records match on compared fields and three have differences: TN3E-33 and TN3E-53 trailing slash in URL, TN3E-54 role-label capitalization. The 95/96/92 source count discrepancy remains unresolved. See [TN3E Sites metadata capture and Index comparison](tn3e-sites-metadata-capture-and-index-comparison-2026-11-29.md).


## TN3E Index complete rendered-table audit

The primary Index currently renders 63 unique code-labelled rows in four groups: 6 ◎, 21 ○, 30 □ and 6 deleted. These cover TN3E-01–TN3E-63 exactly. The new code inventory is `data/research-notes/tn3e-index-code-inventory.jsonl`; field-level Index transcription is still pending. The 95/96/92 source counts and the unrendered 14 △ + 1 △－ remain unresolved. The earlier 60-row estimate is superseded. See [TN3E Index complete rendered-table audit](tn3e-index-complete-rendered-table-audit-2026-11-29.md).


## TN3E full Index–Sites field comparison

The full 63-row Index dataset is now stored in `data/historical-records/tn3e/index-tn3e.jsonl`. Compared with the 63 Sites records, all codes match; 48 records match on evaluation/name/URL/location/language/roles/search count, and 15 have differences. Differences include URL scheme/path/trailing slash, name spacing, language representation, a role-label typo, and search-count formatting/value. Both page versions remain separate. See [TN3E Index capture and full Sites comparison](tn3e-index-capture-and-full-sites-comparison-2026-11-29.md).


## TN3E preliminary candidate source

Registered the 19 Sep 2019 preliminary survey HTML as S65 / `src-tn3e-preliminary-html-2019`. Captured 13 visible △ candidates and one △－ candidate in `data/historical-records/tn3e/preliminary-country-worthy-candidates-2019.jsonl`. The page states 14 △, so one is not rendered; 17 － are stated but not individually listed. The 95/96/92 counts remain unresolved. The attached DOCX direct URL has not yet been recovered. See [TN3E preliminary candidate-list audit](tn3e-preliminary-candidate-list-audit-2026-11-29.md).


## TN3D primary source-pair re-access (29 November 2026)

The primary-host TN3D Index and Sites pages have both been reopened and registered as S66/S67. The Index reports 223 preliminary search results, original grade groups totalling 217, interim grade groups also totalling 217, and 140 ◎/○/□ entries in the simplified World Catalog. Its visible deleted table lists seven codes; the Sites page separately marks TN3D-132 as deleted due to duplication with TN3D-82, which is not listed in that Index deleted table. Existing repository TN3D data remains seven targeted cross-referenced Index rows and five targeted Sites-description rows; full source-pair capture is pending. The primary-host sources have distinct manifest IDs (`src-tn3d-index-primary-html-2022`, `src-tn3d-sites-primary-html-2022`) to preserve the provenance of the earlier ogjc-host targeted subset. See [TN3D source-pair re-access and count audit](tn3d-source-pair-reaccess-and-count-audit-2026-11-29.md).


## TN3D World Catalog count clarification (29 November 2026)

The Index's stated 140-site simplified World Catalog total matches the arithmetic of its stated section totals (16 ◎ + 38 ○ + 86 □), but those headings retain earlier grade totals and do not prove the current 2022 rendered row counts after re-evaluations. A full code inventory is needed to count the current rows and separately count deleted records. The 223 Yahoo Japan search-result count, 217 preliminary grade allocations and 140 stated World Catalog subset are distinct measures. Full row-level Index/Sites import and the TN3D-132 cross-page deletion discrepancy remain pending. See [TN3D source-pair re-access and count audit](tn3d-source-pair-reaccess-and-count-audit-2026-11-29.md).


## Byte-preserving TN3 source archive — 29 November 2026

A separate raw-source capture batch is stored at `data/source-captures/tn3-remaining/20261129T035559Z/`. It contains the original Index and Sites HTML response bodies for TN3A2, TN3B, TN3C and TN3E (8 files; all HTTP 200). The capture manifest records exact response byte counts, SHA-256 checksums, ETags, Last-Modified headers and requested/final URLs. The earlier TN3D pair remains in `data/source-captures/tn3d/20261129T030225Z/`. Raw HTML preservation is independent of structured historical-record completeness; it does not imply that missing or unrendered source rows have been reconstructed.

The 8-file capture was committed by GitHub Actions (archive commit `1248f0c`); the manifest JSON syntax was corrected and the 7 existing source-artifact records were enriched with raw archive paths/checksums. One new artifact record was added for TN3A2 Sites. Current source-artifact register count: 55 records / unique IDs.


## Repository-wide raw HTML source archive — 29 November 2026

A second batch archived 37 additional registered HTML source URLs byte-for-byte at `data/source-captures/unarchived-html/20261129T035758Z/`. It covers JP, TN2A, TN2F, TN3A, TN3E, MY, DE, KR, TW, UK, RUL and WORLD/WORLD-A. All 37 archived paths are present in the Git tree and their tree byte sizes match the capture manifest. The artifact register now contains 55 unique IDs, of which 47 have raw archive references. Two TN3D ogjc mirror URLs failed TLS hostname verification; the equivalent primary www-host pages were archived separately and the mirror failures are explicitly recorded. Six remaining unarchived artifact records are non-HTML formats. See [repository-wide HTML source archive report](tn3-remaining-original-source-archive-2026-11-29.md) and [repository-wide raw HTML archive report](repository-wide-html-source-archive-2026-11-29.md).


## Remaining binary-source archive — 29 November 2026

Five additional registered DOCX/PDF sources were archived byte-for-byte at `data/source-captures/unarchived-binary/20261129T040029Z/`: TN2A preliminary DOCX, TN3A preliminary DOCX, DE-03 PDF and two Korea WTSP PDFs. All five returned HTTP 200; their capture-manifest byte counts match Git tree sizes. The TN2A and TN3A preliminary DOCX files were previously marked unavailable but are now captured. Six additional linked survey manuscripts were registered from earlier TN3 capture batches (TN3A2, TN3B, TN3C, TN3D, TN3E and the shared French preliminary source).

Current artifact register: 61 unique records; 59 have raw archive references. Only two records remain without raw bytes: TN3D ogjc mirror aliases (TLS hostname mismatch; primary www-host equivalents are archived separately). The Taiwan LinkedIn announcement page was subsequently captured byte-for-byte at `data/source-captures/unarchived-html/20261129T040157Z/`; all 61 archived file paths, including duplicate manuscript copies, are present in the Git tree and their byte sizes match. See [remaining DOCX/PDF source archive report](remaining-docx-pdf-source-archive-2026-11-29.md).


## Final registered source-archive check — 29 November 2026

The public Taiwan Stage 3a LinkedIn announcement was captured as a raw `text/html` response (197,628 bytes; HTTP 200) at `data/source-captures/unarchived-html/20261129T040157Z/`. The source-artifact register now has 61 unique records, 59 with raw archive references, and two failed TN3D mirror aliases whose primary-host equivalents are preserved separately. A repository-wide integrity check found all 61 raw archive paths in the Git tree with matching byte sizes. No further registered source artifacts remain without an original-response archive except the two mirror aliases, which are explicitly documented as failures.


## TN3A2 complete visible source-pair extraction — 29 November 2026

The full visible TN3A2 source pair is now transcribed into `data/historical-records/tn3a2/index-tn3a2.jsonl` (95 rows) and `sites-tn3a2.jsonl` (96 anchors). Ninety-five codes match; TN3A2-07 is present only on the Sites page. The Index's visible anchor text TN3A2-20a is retained as a distinct code even though its hyperlink target points to TN3A2-20. The extraction preserves raw row/block HTML and does not infer missing records. The Index says the Yahoo search returned 194 sites, while its displayed evaluation subtotals add to 170; the 24-site gap remains unresolved. See `data/historical-records/tn3a2/extraction-report.md`.


## TN3B complete visible source-pair extraction — 29 November 2026

The full visible TN3B source pair is transcribed into `data/historical-records/tn3b/index-tn3b.jsonl` (97 rows) and `sites-tn3b.jsonl` (99 anchors). All 97 Index codes match Sites anchors; TN3B-09 and TN3B-15 appear only in Sites. The Index declares 194 Yahoo search results while its evaluation subtotals add to 189; the 5-count difference remains unresolved. Raw row/block HTML is preserved. See `data/historical-records/tn3b/extraction-report.md`.


## TN3C complete visible source-pair extraction — 29 November 2026

The full visible TN3C source pair is transcribed into `data/historical-records/tn3c/index-tn3c.jsonl` (99 rows) and `sites-tn3c.jsonl` (99 anchors). All 99 codes match. The Index declares 194 Yahoo search results while its displayed evaluation subtotals add to 206; the 12-count excess remains unresolved. Raw row/block HTML is preserved. See `data/historical-records/tn3c/extraction-report.md`.


## TN3D complete visible source-pair extraction — 29 November 2026

The full visible TN3D source pair is transcribed into `data/historical-records/tn3d/index-tn3d.jsonl` (139 rows) and `sites-tn3d.jsonl` (140 anchors). 139 codes match; TN3D-132 is present only in Sites. The Index declares 223 Yahoo search results while its displayed evaluation subtotals add to 217 (a 6-count gap). The source's stated World Catalog subset of 140 corresponds to the 140 visible Sites anchors, while the Index exposes 139 rows; the missing Index row is now identified by code TN3D-132. Raw row/block HTML is preserved. See `data/historical-records/tn3d/extraction-report.md`.
