# WTSP source-capture coverage matrix

**Snapshot:** 2026-11-29  
**Repository:** `andzi/WTSP`, branch `main`  
**Scope:** Historical-record JSONL files present in the repository tree, source-artifact manifest and source register. Counts are file-row counts, not unique canonical sites. Source-artifact counts are registered manifest entries, not proof that every linked binary was downloaded or inspected.

## 1. Coverage by case

| Case | Index / preliminary rows | Sites / description rows | Other captured rows | Source artifacts | Current capture status |
|---|---:|---:|---:|---:|---|
| DE | Index 52 (36 DE + 16 DEx) | Sites anchors 52 (36 DE + 16 DEx) | Neglected 14 | 4 | All 52 Sites descriptions transcribed with raw HTML blocks; 51 contain narrative text and DEx-16 has no substantive narrative; DE-03 owner form/PDF remains separate |
| JP | Index 26 | Sites 26 | Raw HTML enrichment of all 26 narratives | 4 | All 26 source anchors match existing records; raw HTML blocks preserved; 21/26 manual narratives match after whitespace normalization; five differences (JP-01, JP-09, JP-10, JP-29, JP-58) retained for review |
| KR | Index 26 | Sites 26 (KR-01–13, KR-15–27) | Complete 26-record Sites narrative extraction | 4 | All 26 descriptions transcribed with raw HTML blocks; KR-14 absent from source and not invented; existing non-verbatim summaries retained separately |
| MY | Index 18 (1 ◎, 4 □, 13 △) | Sites 5 (MY-01, -02, -05, -06, -07) | Complete source-faithful extraction of all five visible forms | 4 | All five anchors match; raw source block/paragraph HTML and text preserved; MY-01 form table has 14 rows; page footer excluded from MY-07; 13 △ entries remain Index-only; source note still claims six but five render |
| TN2A | Final Index 49 | Sites 49 | Preliminary HTML 62 | 5 | Final pair code-aligned; preliminary HTML exposes 62 vs 81 declared; linked DOCX remains unavailable |
| TN2F | Final Index 44 | Sites 44 | Preliminary 2019: 68; 2020 copy: 68 | Cross-reference Index 6; description subset 6 | Final pair captured; preliminary versions kept separate; 24 △ records remain preliminary-only |
| TN3A | Final Index: 20 rows; preliminary DOCX: 68 evaluated candidate headings | Final Sites: 20 anchors | Final Index/Sites pair 20/20 code match; preliminary DOCX remains a separate source version | 4 | Final Index/Sites HTML recovered and transcribed; 117 stated preliminary results vs 68 evaluated + 40 quick-evaluated not shown = 108, 9-count gap; TN3A-04 MindTools confirmed and links TN3D-43 |
| TN3A2 | 95 visible Index rows | 96 Sites anchors | Complete visible Index/Sites extraction | 4 | Original Index + Sites HTML and linked DOCX preserved; 95/96 codes match; Sites-only TN3A2-07; Index declares 194 search results but evaluation subtotals sum to 170 |
| TN3B | 97 visible Index rows | 99 Sites anchors | Complete visible Index/Sites extraction | 4 | Original Index + Sites HTML and linked DOCX preserved; 97/99 codes match; Sites-only TN3B-09 and TN3B-15; declared 194 search results vs 189 evaluation subtotal |
| TN3C | 99 visible Index rows | 99 Sites anchors | Complete visible Index/Sites extraction | 4 | Original Index + Sites HTML and linked DOCX preserved; 99/99 codes match; declared 194 search results vs 206 evaluation subtotal (12 excess) |
| TN3D | 139 visible Index rows | 140 Sites anchors | Complete visible Index/Sites extraction | 4 | Primary-host Index + Sites HTML and linked DOCX preserved; 139/140 codes match; TN3D-132 is Sites-only; 223 search results vs 217 evaluation subtotal |
| TN3E | 62 visible Index rows (63 pre-existing records; TN3E-20 not visible) | 63 Sites anchors | Source-visible raw HTML extraction + existing 63/63 structured pair | 5 | Primary-host Index/Sites and linked DOCX preserved; 62/63 visible codes match; TN3E-20 is Sites-only in current HTML; existing 63-record Index/Sites datasets retained with 48/63 field matches and 15 differences; 186 search results, top 96 used, 92 evaluation subtotal |
| TW | Index 33 (11 World + 22 △) | Forms 11 | All 11 source-present forms transcribed with raw HTML | 4 | 11/11 forms enriched with original narrative and raw HTML; 22 △ entries remain Index-only by source design; TW-48 anchor/form mismatch (body prints TW-15) preserved; other source versions claim 12+22 and 11+19 |
| UK | Local Index 29 | Sites 29 | External-code occurrences 50; 50 resolved | 3 | Local pair code-aligned; 50/50 external occurrences resolve to 49 unique historical records after TN3A-04 final Index recovery |

## 2. Current repository inventory

- 19 case folders under `data/historical-records/`.
- 59 historical-record JSONL files.
- 81 source-artifact manifest records, 75 with a `raw_archive.path`.
- 95 source-register entries (S01–S95).
- UK external-code relationship set: 50 occurrences; all 50 now resolve to 49 unique historical records after TN3A-04 recovery.
- UK Sites editorial summaries remain separate from historical raw records: 26 summaries, 164 words total, stored in `data/research-notes/uk-site-description-summaries.jsonl`.

The earlier pre-import baseline (15 folders, 31 JSONL files, 64 source artifacts and 63 source-register entries) is historical only.
## 3. Interpretation and limits

1. Equal Index/Sites row counts do not by themselves prove field-level completeness. JP and KR still need source-to-record audits.
2. MY and TW Sites counts are subsets of their Indexes, not automatically missing captures: MY's five forms cover its 1 ◎ + 4 □ rows; TW's 11 forms cover its 11 World Catalog rows. Preserve the remaining editor/version discrepancies and TW-48/TW-15 form-code mismatch.
3. DE has an Index and neglected-sites file plus a verified Sites-DE page covering DE-01–36 and DEx-01–16; the 52 Sites description records have not yet been transcribed into JSONL.
4. TN3A, TN3A2, TN3B, TN3C and TN3D now have visible Index/Sites source-pair transcriptions with raw row/block HTML preserved. TN3A has a 20/20 code match; TN3E has a separate source-visible raw extraction (62 Index rows / 63 Sites anchors) alongside its earlier 63/63 structured datasets.
5. TN3A-04 MindTools is now confirmed in the recovered final Index/Sites pair; the preliminary no-code record remains separate, and the 117/68/40/9 source count discrepancy is unresolved.
6. TN2A's preliminary source-count discrepancy and inaccessible DOCX remain documented. TN3A's preliminary 117/68/40/9 count discrepancy remains, but its DOCX is captured and the final Index/Sites pair has been recovered.
7. Historical evaluations, source locations and naming differences remain source-specific. No canonical identity merge is implied by exact code matching.

## 4. Recommended next capture order

1. **DE Sites description fidelity:** if needed, add separately attributed concise summaries for selected records; do not treat the 52-row anchor map as a full prose transcription.
2. **TN3E source recovery, then full TN3B/C/D Index imports:** TN3E's accessible rendering is incomplete against its own section counts; recover the companion DOCX or a complete authoritative rendering before importing. Then replace targeted-only TN3B/C/D coverage with complete, source-verified imports while preserving existing targeted files and provenance.
3. **TN3A2 extraction:** completed 95 visible Index rows and 96 Sites description anchors; 95 codes match, with TN3A2-07 present only in Sites. The 194 search-result total versus 170 evaluation subtotal remains an unresolved source-level count discrepancy.
4. **TN3A preliminary count reconciliation:** compare the 117 stated search results, 68 evaluated headings, 40 quick-evaluated entries not shown, and the unresolved nine-record gap; preserve the recovered final 20-row pair.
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

A second batch archived 37 additional registered HTML source URLs byte-for-byte at `data/source-captures/unarchived-html/20261129T035758Z/`. It covers JP, TN2A, TN2F, TN3A, TN3E, MY, DE, KR, TW, UK, RUL and WORLD/WORLD-A. All 37 archived paths are present in the Git tree and their tree byte sizes match the capture manifest. At this capture-sequence checkpoint, the artifact register contained 55 unique IDs, of which 47 had raw archive references. Two TN3D ogjc mirror URLs failed TLS hostname verification; the equivalent primary www-host pages were archived separately and the mirror failures are explicitly recorded. Six remaining unarchived artifact records are non-HTML formats. See [repository-wide HTML source archive report](tn3-remaining-original-source-archive-2026-11-29.md) and [repository-wide raw HTML archive report](repository-wide-html-source-archive-2026-11-29.md).


## Remaining binary-source archive — 29 November 2026

Five additional registered DOCX/PDF sources were archived byte-for-byte at `data/source-captures/unarchived-binary/20261129T040029Z/`: TN2A preliminary DOCX, TN3A preliminary DOCX, DE-03 PDF and two Korea WTSP PDFs. All five returned HTTP 200; their capture-manifest byte counts match Git tree sizes. The TN2A and TN3A preliminary DOCX files were previously marked unavailable but are now captured. Six additional linked survey manuscripts were registered from earlier TN3 capture batches (TN3A2, TN3B, TN3C, TN3D, TN3E and the shared French preliminary source).

At this capture-sequence checkpoint, the artifact register had 61 unique records; 59 had raw archive references. Only two records remain without raw bytes: TN3D ogjc mirror aliases (TLS hostname mismatch; primary www-host equivalents are archived separately). The Taiwan LinkedIn announcement page was subsequently captured byte-for-byte at `data/source-captures/unarchived-html/20261129T040157Z/`; all 61 archived file paths, including duplicate manuscript copies, are present in the Git tree and their byte sizes match. See [remaining DOCX/PDF source archive report](remaining-docx-pdf-source-archive-2026-11-29.md).


## Final registered source-archive check — 29 November 2026

The public Taiwan Stage 3a LinkedIn announcement was captured as a raw `text/html` response (197,628 bytes; HTTP 200) at `data/source-captures/unarchived-html/20261129T040157Z/`. At this capture-sequence checkpoint, the source-artifact register had 61 unique records, 59 with raw archive references, and two failed TN3D mirror aliases whose primary-host equivalents were preserved separately. A repository-wide integrity check found all 61 raw archive paths in the Git tree with matching byte sizes. No further registered source artifacts remain without an original-response archive except the two mirror aliases, which are explicitly documented as failures.


## TN3A2 complete visible source-pair extraction — 29 November 2026

The full visible TN3A2 source pair is now transcribed into `data/historical-records/tn3a2/index-tn3a2.jsonl` (95 rows) and `sites-tn3a2.jsonl` (96 anchors). Ninety-five codes match; TN3A2-07 is present only on the Sites page. The Index's visible anchor text TN3A2-20a is retained as a distinct code even though its hyperlink target points to TN3A2-20. The extraction preserves raw row/block HTML and does not infer missing records. The Index says the Yahoo search returned 194 sites, while its displayed evaluation subtotals add to 170; the 24-site gap remains unresolved. See `data/historical-records/tn3a2/extraction-report.md`.


## TN3B complete visible source-pair extraction — 29 November 2026

The full visible TN3B source pair is transcribed into `data/historical-records/tn3b/index-tn3b.jsonl` (97 rows) and `sites-tn3b.jsonl` (99 anchors). All 97 Index codes match Sites anchors; TN3B-09 and TN3B-15 appear only in Sites. The Index declares 194 Yahoo search results while its evaluation subtotals add to 189; the 5-count difference remains unresolved. Raw row/block HTML is preserved. See `data/historical-records/tn3b/extraction-report.md`.


## TN3C complete visible source-pair extraction — 29 November 2026

The full visible TN3C source pair is transcribed into `data/historical-records/tn3c/index-tn3c.jsonl` (99 rows) and `sites-tn3c.jsonl` (99 anchors). All 99 codes match. The Index declares 194 Yahoo search results while its displayed evaluation subtotals add to 206; the 12-count excess remains unresolved. Raw row/block HTML is preserved. See `data/historical-records/tn3c/extraction-report.md`.


## TN3D complete visible source-pair extraction — 29 November 2026

The full visible TN3D source pair is transcribed into `data/historical-records/tn3d/index-tn3d.jsonl` (139 rows) and `sites-tn3d.jsonl` (140 anchors). 139 codes match; TN3D-132 is present only in Sites. The Index declares 223 Yahoo search results while its displayed evaluation subtotals add to 217 (a 6-count gap). The source's stated World Catalog subset of 140 corresponds to the 140 visible Sites anchors, while the Index exposes 139 rows; the missing Index row is now identified by code TN3D-132. Raw row/block HTML is preserved. See `data/historical-records/tn3d/extraction-report.md`.


## TN3E source-visible HTML extraction — 29 November 2026

The preserved primary-host Index HTML exposes 62 coded rows; the Sites HTML exposes 63 anchors. 62 codes match and TN3E-20 appears only in Sites. The repository's pre-existing 63-row Index dataset also contains TN3E-20, but that code is not visible in the current captured Index HTML; the earlier record is retained separately and is not deleted or silently inserted into the source-visible extraction. New raw-fragment-preserving outputs are under `data/historical-records/tn3e/source-visible/`. The Index declares 186 search results and says the top 96 are used; displayed evaluation subtotals add to 92, leaving a four-count gap against the top-96 statement. Existing 63/63 structured datasets and their 48/63 exact field matches / 15 differences remain intact.

## TN3C/TN3E source-host provenance correction — 29 November 2026

The 8-file TN3 source-pair capture manifest shows TN3C Index/Sites and TN3E Index/Sites were downloaded from the primary `www.osaka-gu.ac.jp` host, although the initial source-artifact rows still referenced the old `www.ogjc.osaka-gu.ac.jp` URLs. The registry now separates those failed ogjc aliases from primary-host source artifacts. TN3E Sites primary artifact has both capture copies recorded. TN3C extraction records now reference the primary artifact IDs. No raw bytes are attributed to the failed ogjc requests.


## Current source-artifact register and extraction status — 29 November 2026

The source-artifact register now contains 64 unique records. There are 58 records with a primary `raw_archive` pointer and 3 additional copy pointers, for 61 source-artifact archive file references; all 61 paths exist in the Git tree and their byte sizes match the registered values. The linked-asset primary-host recovery manifest contains 13 responses: 12 valid linked assets and one HTTP-200 university not-found HTML page returned instead of the requested TN3E PNG; that response is preserved but explicitly classified as a failed asset recovery. Six old-host aliases remain explicitly unarchived: TN3C Index/Sites, TN3D Index/Sites and TN3E Index/Sites. Their corresponding primary-host pages are preserved under separate artifact IDs; TN3E Sites has two preserved primary-host copies.

Complete visible source-pair extraction now exists for TN3A2 (95 Index / 96 Sites), TN3B (97 / 99), TN3C (99 / 99), and TN3D (139 / 140). TN3E has a separate raw source-visible layer (62 Index / 63 Sites) and its earlier structured 63/63 datasets remain intact. TN3A has not yet been imported as a complete final source pair. The source-pair extraction reports preserve every count discrepancy rather than reconciling by inference.


## TN3A preliminary DOCX content extraction — 29 November 2026

The original TN3A preliminary DOCX is preserved byte-for-byte (106,297 bytes; SHA-256 recorded in the source-artifact register) and structurally extracted. It contains 577 paragraphs, no tables and one embedded image. The source-visible candidate extractor produced 68 preliminary candidate records, each with its source heading and following paragraph sequence plus raw OOXML. The document says 117 sites were listed, 68 evaluated candidates (1 ◎, 4 ○, 15 □, 3 △, 45 －) and 40 quick-evaluated irrelevant/neglected sites were not shown; 68+40=108, leaving a 9-site gap. No final TN3A catalog codes were assigned within that preliminary DOCX extraction. A separate final Index/Sites pair has since been recovered and transcribed with 20/20 matching codes; TN3A-04 MindTools is confirmed. The preliminary no-code observation remains unchanged and is linked to TN3A-04 by a separate confirmed relationship.


## DE Sites-DE complete description transcription — 29 November 2026

All 52 existing DE Sites historical records have now been enriched from the archived Sites-DE HTML. The source contains 36 DE anchors and 16 DEx anchors; all 52 codes match the existing record set with no duplicates, omissions or extras. 51 records contain narrative text; DEx-16 has no substantive narrative, but its complete source block is preserved. Each record now includes raw_description, source line HTML, description paragraph HTML and complete source block HTML. Existing historical IDs, source order, Index cross-reference IDs and source-section classifications were retained. See `data/historical-records/de/sites-de-extraction-report.md`.


## Korea Stage 3a complete description transcription — 29 November 2026

All 26 existing Korea Sites records have been enriched from the archived combined Stage 3a HTML. The source contains KR-01–13 and KR-15–27; KR-14 is absent. All 26 anchors match existing records with no duplicates, omissions or extras. All 26 have narrative text. The original source description blocks, line HTML and paragraph HTML are now preserved alongside the earlier non-verbatim summaries. See `data/historical-records/kr/sites-kr-extraction-report.md`.


## Japan Sites-JP raw HTML enrichment — 29 November 2026

All 26 JP Sites anchors matched the existing 26 historical records, with no missing/extra codes or duplicate anchors. Original source line HTML, description paragraphs, complete source blocks and source description text are now preserved alongside the earlier manual `raw_description` transcription. 21/26 manual descriptions match the source text after whitespace normalization. Five differences remain visible and are not overwritten: JP-01 (source 3,854 chars vs manual 1,506), JP-09 (1,660 vs 1,664), JP-10 (4,914 vs 2,340), JP-29 (176 vs 175), JP-58 (286 vs 285). See `data/historical-records/jp/sites-jp-html-enrichment-report.md`.


## Taiwan Stage 3a source-form transcription — 29 November 2026

All 11 source-present site forms were enriched from the archived combined Taiwan Stage 3a HTML. All 11 anchors match the existing 11 form records; no missing or extra codes and no duplicate anchors. Each record now includes source description text, line HTML, description paragraph HTML and complete source block HTML. The 22 △ Index entries have no source forms and remain Index-only; no form was invented. The TW-48 anchor is retained as TW-48 while its form body prints TW-15; the mismatch is explicitly recorded. See `data/historical-records/tw/sites-tw-extraction-report.md`.


## Malaysia Sites-MY source-form extraction — 29 November 2026

All five source anchors (MY-01, MY-02, MY-05, MY-06 and MY-07) match the five existing historical records. The enriched records preserve source description text, paragraph HTML, complete site-block HTML and source-line links separately from existing summaries. MY-01 contains the original Site Description Form table (14 rows); the global navigation/footer tables after MY-07 are excluded from that site's source block. No missing or duplicate codes were found. The 13 △ Index entries remain Index-only because the Sites page contains no forms for them. See `data/historical-records/my/sites-my-html-enrichment-report.md` and its JSON manifest.


## Linked-asset primary-host recovery quality check — 29 November 2026

The 29 Nov primary-host recovery batch contains 13 HTTP-200 responses with no transport failures. Twelve responses are valid linked assets (six GIFs, two PDFs, three DOCX files and one PNG). The remaining response is not an asset: the requested `Index-TN3E_clip_image002.png` redirected to `https://www.ogu.ac.jp/404.html` and returned the university's Japanese not-found page with HTTP 200. Its response bytes are retained as evidence, but the manifest now marks it `http_200_not_found_html` and `valid_linked_asset: false`. Do not count it as a recovered PNG. The 12 valid assets and their original source-page/link references remain preserved.


## Post-matrix catalog imports and current repository counts (29 Nov 2026)

The source-case table above is the earlier matrix snapshot. Subsequent source-first work has imported the CN, RUL, X1BZ, X2TL and final TN3A source cases, so the earlier folder/file/artifact counts must not be presented as current.

| Added case | Source observations | Index rows | Sites anchors | Pair reconciliation |
|---|---:|---:|---:|---|
| CN — China country team (A) | Original submitted source and later outputs copy preserved separately | 15 | 15 | 15/15 codes match; CN-01 and CN-04 detailed forms |
| RUL — Russian-language country team (A) | Original source, 2020 revision and later outputs copy preserved separately | 40 | 40 | 40/40 codes match; source header says 35 but 40 visible rows/anchors |
| X1BZ — Business-oriented SIG (C mapping) | 2 | 2 | 2 | 2/2 codes match; tentative grades and source differences retained |
| X2TL — Tools SIG (A/C row-level mapping) | 14 | 7 | 7 | 7/7 Index/Sites codes match; 5 cross-references and 2 ∆－ source observations remain in source dataset |
| TN3A — Creative Thinking Methods (C) | 20 final Index rows; 68 preliminary DOCX headings | 20 | 20 | 20/20 code match; TN3A-04 MindTools confirmed; preliminary 117/68/40/9 arithmetic gap remains |

Current repository counts at the post-import snapshot:
- 19 case folders under `data/historical-records/`;
- 59 historical-record JSONL files;
- 81 source-artifact manifest records, 75 with a `raw_archive.path`;
- 95 source-register entries (S01–S95).

These are repository inventory counts, not unique-site counts and not website-homepage capture counts. The earlier baseline values (15 folders, 31 JSONL files, 64 artifact records and 63 source-register entries) describe the pre-import matrix snapshot only.
