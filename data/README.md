# WTSP data layers

This directory contains pilot data illustrating the project's two-layer architecture.

## Germany Sites-DE source-anchor capture (2024 page)

- `historical-records/de/sites-de-2024.jsonl` — 52 source-anchor records for DE-01–DE-36 and DEx-01–DEx-16, in source order, linked to the corresponding Germany Index records.
- [Germany Sites-DE source-anchor capture and fidelity report](../docs/research-reports/de-sites-anchor-capture-2026-11-29.md).
- Completed 29 Nov 2026: all 52 records enriched from the archived source HTML. 51 contain narrative text; DEx-16 has no substantive narrative. Each record now includes `raw_description`, source line HTML, description paragraph HTML and complete source block HTML. See `sites-de-extraction-report.md` and [complete extraction report](../docs/research-reports/de-sites-anchor-capture-2026-11-29.md).
- DE-03's owner-contributed Standard Form and close introduction are separate artifacts in the source manifest. DEx records remain out-of-Germany source observations.
- `historical-records/de/de03-owner-form-2022.jsonl` captures the structured fields of the DE-03 owner-contributed form (Michael Orloff, 26 Dec 2022); the long-form introduction remains a separate HTML/PDF source artifact.

## Structure

- `source-artifacts.jsonl` — source artifact manifest. Each line is one original source artifact.
- `historical-records/` — source-faithful historical observations, grouped by source team/case.
- `current/sites/` — normalized canonical website records, each with a stable project ID.

## Japan source pair — first full index transcription

- `historical-records/jp/index-jp.jsonl` — all 26 rows from the historical Japan index: 12 A/TRIZ and 14 C/Around-TRIZ, in source order.
- [Japan index import quality report](../docs/research-reports/jp-index-import-quality-2026-11-29.md).
- `historical-records/jp/sites-jp.jsonl` — all 26 site anchors (12 A/TRIZ; 14 C/Around-TRIZ), with narrative descriptions transcribed from the rendered HTML. JP-01 and JP-10 Site Description Forms are also captured. The transcription is not compared against the unacquired DOCX binary.
- `research-notes/jp/site-description-summaries.jsonl` — separate editorial summaries of the historical descriptions; these are explicitly not verbatim WTSP text.
- `current/sites/site_000001.json` — the candidate canonical site for JP-01 only.

The index transcription preserves source codes, source order, historical grades, roles, descriptions, URL strings, notes, search-page counts, description flags and attribution/date strings. Blank cells are null. It is not a current website verification.

## TN2A preliminary survey (2A)

- `historical-records/tn2a-preliminary/index-2a-english-world.jsonl` — 62 visible rows from the 2019 preliminary English-language, worldwide TRIZ search. This is not the final TN2A source pair.
- [TN2A preliminary import quality report](../docs/research-reports/tn2a-preliminary-import-quality-2026-11-29.md).

The preliminary page declares 81 top-ranked sites but only 62 rows are visible in the accessible HTML extraction. The 19-row difference (1 □, 18 △) remains unresolved. The missing □ may be the same underlying record implied by the final Index's 24 □ header versus 23 visible rows; this is a plausible arithmetic reconciliation, not an identified site. The linked DOCX is now preserved byte-for-byte at `data/source-captures/unarchived-binary/20261129T040029Z/TN2A/`; the count discrepancy remains a separate extraction question.

- The original B3-News preliminary page is separately registered as source artifact `src-tn2a-pre2a-b3-html-2019` and source-register entry S35. It is distinct from the catalog-folder copy used for the current 62-row transcription; a complete row-by-row comparison between the two HTML copies remains pending.
- The linked DOCX `SearchTRIZ-Yahoo-World-inEnglish-190315A.docx` is preserved byte-for-byte; see the source-artifact register for its archive path and checksum.

## TN2A final source pair

- `historical-records/tn2a/index-tn2a.jsonl` — 49 visible final index rows, including raw composite historical evaluation notation.
- `historical-records/tn2a/sites-tn2a.jsonl` — 49 matching site-description anchors; six have narrative text captured, others retain metadata/notes with null descriptions where none was present.
- [TN2A final import quality report](../docs/research-reports/tn2a-final-import-quality-2026-11-29.md).

The source pages imply 50 records across their section counts, but only 49 rows are visible; one □ record remains unresolved. Its count gap may correspond to the single □ row missing from the preliminary HTML, after five reclassifications; identity remains unverified. This final pair is distinct from the preliminary 2A survey dataset.

## TN2A preliminary-to-final comparison

- [TN2A preliminary-to-final comparison report](../docs/research-reports/tn2a-preliminary-final-comparison-2026-11-29.md) — 47 normalized-hostname matches between the 62 visible preliminary rows and 49 visible final Index rows; 15 visible preliminary-only △ records; two later additions. The 19 rows not exposed in preliminary HTML remain unclassified/unmatched pending DOCX acquisition.
- `relationships/tn2a-preliminary-to-final-crosswalk.jsonl` — 47 explicit links from visible preliminary rows to final Index records, preserving grade/name/URL differences; matching strips URL scheme, `www` and embedded whitespace.

## TN3B cross-reference subset

- historical-records/tn3b/cross-referenced-index-records.jsonl — four TN3B index rows explicitly referenced from TN2A.
- historical-records/tn3b/cross-referenced-site-descriptions.jsonl — matching four TN3B site-description records.
- relationships/tn2a-tn3b-cross-references.jsonl — four source-level cross-reference relationships; these are not automatic identity merges.
- TN2A–TN3B cross-reference report: ../docs/research-reports/tn2a-tn3b-cross-reference-capture-2026-11-29.md.

This is a targeted subset, not a complete TN3B import.

## TN3C/TN3D/TN3E cross-referenced site-description summaries

- `research-notes/tn3cde-site-description-summaries.jsonl` — eight editorial summaries for the TN2A-cross-referenced records TN3C-03, TN3C-23, TN3D-08, TN3D-10, TN3D-11, TN3D-16, TN3D-45 and TN3E-20.
- The summaries were prepared after the original osaka-gu.ac.jp Sites pages became accessible; the previously used ogjc.osaka-gu.ac.jp mirror timed out.
- Each summary is explicitly marked as editorial and non-verbatim. Source writer and date, source page URL, page version date and source-specific notes are preserved. Existing historical raw_description values were not overwritten.

## TN3C/TN3D/TN3E cross-reference subsets

- `historical-records/tn3c/` — two TN3C index and site-description records cross-referenced from TN2A.
- `historical-records/tn3d/` — five TN3D index and site-description records cross-referenced from TN2A.
- `historical-records/tn3e/` — one TN3E index and site-description record cross-referenced from TN2A.
- `relationships/tn2a-tn3cde-cross-references.jsonl` — eight forward source relationships plus one reverse-source assertion documenting a mismatch.
- [TN2A–TN3C/TN3D/TN3E cross-reference report](../docs/research-reports/tn2a-tn3cde-cross-reference-capture-2026-11-29.md).
- Eight non-verbatim editorial description summaries: `research-notes/tn3cde-site-description-summaries.jsonl`.

This is a targeted subset, not complete imports of these survey cases. Some description fields are partial because full-page retrieval timed out.

## TN2F preliminary survey (2F, 2019)

- `historical-records/tn2f/preliminary-2f-2019.jsonl` — all 68 rows from the 2019 preliminary TN2F HTML survey: 6 ◎, 11 ○, 27 □ and 24 △. The preliminary source has no TN2F-## site codes; `original_site_code` is null for all 68 records.
- Source: `eWTSP-News2019-Pre2F-USA-English-190327.html`, posted 31 Mar 2019 and updated 9 Apr 2019.
- The companion DOCX is linked by the original page but has not yet been acquired or checksummed.

This is a distinct, earlier source artifact. Do not merge its observations into the later final Index/Sites pair or overwrite changed URLs, names or evaluations.

## TN2F preliminary survey — 2020 catalog-folder copy

- `historical-records/tn2f/preliminary-2f-2020-copy.jsonl` — 68 rows from the copy of the preliminary survey page stored in the TN2F catalog folder; page footer reports an update on 2 May 2020.
- This is preserved separately from the original 2019 B3-News page. A rendered-table comparison identifies a URL-scheme change for TN2F-04 (HTTP in the 2020 copy; HTTPS in the 2019 B3-News page).
- No TN2F site codes are assigned in this copy. The companion DOCX and raw HTML binaries remain unacquired.

- `relationships/tn2f-preliminary-to-final-crosswalk.jsonl` — 88 version-crosswalk links: each of the 44 preliminary rows in both the 2019 and 2020 source versions is paired with its later coded TN2F Index record by sequence, label and URL evidence. These links preserve differences; they do not merge historical records.

## TN2F full visible source pair

- `historical-records/tn2f/index-tn2f.jsonl` — all 44 visible Index rows, TN2F-01 through TN2F-44, in source order.
- `historical-records/tn2f/sites-tn2f.jsonl` — all 44 matching Sites anchors, TN2F-01 through TN2F-44, in source order. Metadata is captured for all 44; seven description-bearing entries (-04, -06, -07, -11, -12, -15, -29) now have transcribed_unverified raw_description text. The seven editorial summaries remain separate under D-017; TN2F-06/-07 forms and close introductions remain to be captured.
- [TN2F full visible-pair import quality report](../docs/research-reports/tn2f-full-import-quality-2026-11-29.md).

**Count clarification:** the source page's aggregate 68 includes 24 △ country-worthy candidates, but the paired World Catalog Index/Sites tables display only 44 ◎/○/□ records (7 ◎, 10 ○, 27 □). The Index top summary instead states 6 ◎ and 11 ○. Preserve both counts and do not invent 24 missing anchors.

- Seven separate editorial, non-verbatim summaries of TN2F narratives/forms (not substitutes for historical source text): `research-notes/tn2f-site-description-summaries.jsonl` (TN2F-04, -06, -07, -11, -12, -15 and -29). Writer/date and related form attribution are preserved; raw historical descriptions are not overwritten.

## TN2F cross-reference subset

- `historical-records/tn2f/cross-referenced-index-records.jsonl` — six TN2F index records referenced by TN3B/TN3C/TN3D/TN3E.
- `historical-records/tn2f/cross-referenced-site-descriptions.jsonl` — six matching TN2F site-description records.
- Six explicit historical cross-reference relationships are retained separately.
- [TN3B/TN3C/TN3D/TN3E–TN2F cross-reference report](../docs/research-reports/tn3bcde-tn2f-cross-reference-capture-2026-11-29.md).

The targeted subset is preserved as an earlier research product and is not a substitute for the 44-row paired import.

## Pilot: Japan (JP-01)

The pilot uses the historical Japan team index and site-description pages:
- `historical-records/jp/index-jp.jsonl` — the JP-01 row as shown in the historical index.
- `historical-records/jp/sites-jp.jsonl` — the corresponding JP-01 site-description/form section.
- `current/sites/site_000001.json` — a candidate canonical site linked to both historical observations.

The current record is intentionally not marked active or published. Its operational status is `unknown`, its canonical URL is null, and `last_verified_at` is null. The historical ◎ grade, old URLs, and old descriptions are not assertions about the website today.

## Capture quality

These pilot entries are transcriptions from the accessible historical HTML pages, not verified binary captures of the original XLSX/DOCX files. The index page identifies those companion files, but their binary retrieval and checksums have not yet been completed.

Do not use the pilot as a complete import or as an endorsement of current site status. It exists to test identity, provenance, source pairing, historical-value preservation and schema design.

## Data rules

1. One JSON object per line in JSONL files.
2. Do not edit historical values to match current observations.
3. Correct transcription errors through documented correction events.
4. Link current sites to every relevant historical record.
5. Keep source artifacts and capture fidelity explicit.
6. Do not publish a candidate current record until current verification and editorial review are complete.


## Optional owner close introductions

- `research-notes/owner-site-introduction-summaries.jsonl` — seven editorial, non-verbatim summaries for the seven optional close introductions listed in section (5) of the original WTSP Source Documents register: JP-01, RUL-01, MY-01, JP-10, TN2F-06, TN2F-07 and DE-03.
- Each summary is separate from the historical Index/Sites record and linked to its own source artifact. No historical site description was overwritten.
- The seven pages vary in language, authorship, date, and composition: third-party overview, owner Standard Form, free-format introduction, presentation and annual-report supplements are distinct components.
- DE-03's HTML page links to a revised PDF. The PDF text was reviewed through browser extraction (28 pages exposed), while the WTSP source register describes it as 26 pages. The PDF binary remains unarchived and unchecked.
- [Owner close-introduction capture report](../docs/research-reports/owner-site-introduction-capture-2026-11-29.md).


## WTSP unfinished source-data manuscripts (index updated 15 May 2024)

- `source-register/unfinished-manuscripts-2024.jsonl` — 19 visible entries from Toru Nakagawa's separate index of unfinished/ongoing source manuscripts, in source-page order.
- The records preserve the original five-stage process and sub-stage labels. They are source-manuscript metadata, not website records; use `schemas/unfinished-manuscript-register.schema.json`, not the historical site-record schema.
- Visible distribution: 2 Stage 1 entries, 11 Stage 2, 3 Stage 3 and 3 Stage 4. The Stage 5 heading is present but no entries are exposed in the rendered page.
- The page header says latest update 15 May 2024, while the footer says 22 Oct 2023. Both are retained. The linked manuscript destinations are rendered as image controls and were not exposed by the page extractor; no filenames or URLs have been guessed.
- [Unfinished-manuscript register capture report](../docs/research-reports/unfinished-manuscripts-register-2026-11-29.md).


## South Korea TRIZ Sites — Stage 3a manuscript (2024)

- `historical-records/kr/index-kr.jsonl` — 26 Index v1.2 records from Min-Gyu Lee's South Korea TRIZ manuscript, dated 14 May 2024 and posted 15 May 2024.
- `historical-records/kr/sites-kr.jsonl` — 26 corresponding site-description records from the same combined HTML page; the description component is dated 16 Apr 2024. All 26 original narratives are now transcribed with raw source line/paragraph/block HTML; KR-14 is absent from the source.
- The source codes run KR-01–KR-13 and KR-15–KR-27. KR-14 is absent from both source components; no missing code was invented.
- Composite historical evaluation strings and malformed URL strings are preserved. Site descriptions are represented by concise, clearly labeled non-verbatim summaries; raw_description remains null.
- The history table contains a v0.7 count inconsistency (28 sites versus component additions totaling 38); see the [South Korea Stage 3a quality report](../docs/research-reports/kr-stage3a-import-quality-2026-11-29.md).


## Korea Stage 2b v0.7 provenance (2023)

- `research-notes/kr-stage2b-provenance-2023.jsonl` — five source observations from the unfinished-manuscript index, 2023 forum correspondence, public v0.7 infographic, ETRIA TFC 2023 slides and Stage 3a history.
- The underlying Word/Excel v0.7 attachments are not exposed by the forum page. Lee explicitly requested that v0.7 not be publicly uploaded before site-owner/key-person permission was obtained; email addresses were removed from the shared attachment.
- Four incompatible count statements remain unresolved: 25 in the unfinished index; 27 in TFC 2023 slides; 28 in the Stage 3a history; and 8+6+24=38 in the same history table's additions breakdown. Do not select or normalize one as correct.
- [Korea v0.7 provenance and count reconciliation report](../docs/research-reports/kr-stage2b-provenance-2023-2026-11-29.md).


## Taiwan TRIZ Sites — Stage 3a manuscript (2024)

- `historical-records/tw/index-tw.jsonl` — 33 visible Index rows: 11 World Catalog group and 22 △ Country Catalog group.
- `historical-records/tw/sites-tw.jsonl` — 11 Site Description forms, seven by Ming-Hung Sung and four added by Youn-Jan Lin.
- The visible page and related WTSP sources disagree on counts (7+25 in the July 2023 note; 11+19 in a February 2024 LinkedIn announcement; 11+22 in the visible Stage 3a Index table; 12+22 in the unfinished-manuscript index). No count is normalized.
- TW-48 is listed in the Index, but the Site Description Form body prints TW-15. The source mismatch is retained.
- Site-description prose is represented by short non-verbatim summaries; raw_description remains null. See the [Taiwan Stage 3a quality report](../docs/research-reports/tw-stage3a-import-quality-2026-11-29.md).


## Taiwan Stage 3a — World Catalog integration check

- `research-notes/tw-stage3a-world-integration-check.jsonl` records five observations from the World Catalog top page, A parent page, A1, A2 and A2P.
- No Taiwan site code appears in the published A1, A2 or A2P pages inspected. A1 is dated Aug 2021; A2 Dec 2020; A2P Aug 2021.
- The A3 World TRIZ Sites Extended Index for □ is explicitly marked under construction. Therefore the captured Taiwan Stage 3a manuscript is not evidenced as integrated into the published A World Catalog components; unpublished or later integration files remain possible.
- [Taiwan Stage 3a quality report](../docs/research-reports/tw-stage3a-import-quality-2026-11-29.md) includes the integration check.


- `research-notes/tw-stage3a-count-reconciliation.jsonl` — four source-specific count claims for the Taiwan manuscript (July 2023 note, 4 Feb 2024 LinkedIn announcement, visible Stage 3a Index table, and 2024 unfinished-manuscript index). The LinkedIn article is source S53. Counts remain distinct and unnormalized.


## Malaysia TRIZ Sites — Stage 4b source manuscript

- `historical-records/my/index-my.jsonl` — 18 Index rows (MY-01–MY-18), last updated 27 Apr 2023.
- `historical-records/my/sites-my.jsonl` — five visible site-description records (MY-01, MY-02, MY-05, MY-06, MY-07); page last updated 6 Jun 2020.
- The Sites page editor note claims six ◎○□ records, but only five are present in its rendered content. The Index has one ◎ and four □ records (five total); no sixth description is invented.
- The 2023 Source Documents register labels both files revised on 7 May 2023, but the Sites page's own footer remains 2020. The separate MY-01 Site Introduction was updated 27 Apr 2023 and is a distinct artifact.
- [Malaysia Stage 4b capture report](../docs/research-reports/my-stage4b-import-quality-2026-11-29.md).
- `historical-records/my/sites-my-html-enrichment-manifest.json` and `sites-my-html-enrichment-report.md` — source-faithful extraction of all five visible forms; raw HTML and paragraph blocks preserved, including the 14-row MY-01 form table; global footer excluded from MY-07.


- `research-notes/my-stage4b-world-integration-check.jsonl` records the Malaysia source-set comparison against A2, A2P and the A parent page. MY-01 (◎) is present in A2/A2P; MY-02, MY-05, MY-06 and MY-07 (□) are not found, and A3 remains under construction. This is partial Stage 5 integration evidence, not proof about unpublished files.


## Germany TRIZ and Around-TRIZ Sites — Stage 4b manuscript (2022)

- `historical-records/de/index-de-2022.jsonl` — 52 source Index rows: 19 Germany TRIZ sites (DE-01–19), 17 Germany Around-TRIZ sites (DE-20–36) and 16 out-of-Germany records (DEx-01–16).
- Out-of-Germany DEx records are kept separate from Germany site entities; their home-country catalog relationships require separate cross-referencing.
- The combined source page also contains site descriptions and a neglected-sites table; those components are not transcribed in this index-only pass.
- The editor explicitly says duplicate checking of imported survey cases was not completed on 15 Dec 2022. Manual additions (DE-03, DE-12, DE-29) are noted in the report.
- [Germany Stage 4b index capture report](../docs/research-reports/de-stage4b-index-capture-2026-11-29.md).


- `historical-records/de/neglected-sites-2022.jsonl` — 14 separate rows from the Germany manuscript's “Websites Neglected (△ or －)” table. The source assigns no site codes and omits descriptions; the placeholder “##” is retained and original_site_code remains null.
- [Germany neglected-sites capture report](../docs/research-reports/de-neglected-sites-capture-2026-11-29.md).


## United Kingdom TRIZ and Around-TRIZ Sites — Stage 4b (2022)

- `historical-records/uk/index-uk-local-2022.jsonl` — 29 local UK-coded rows: 15 TRIZ (A) and 14 Around-TRIZ (C).
- `historical-records/uk/sites-uk-2022.jsonl` — 29 corresponding historical site-description records; editorial summaries are stored separately in `research-notes/uk-site-description-summaries.jsonl` (26 summaries, 164 words total).
- Published Index-UK.html contains 79 rows: the 29 local UK codes plus 50 external TN2A/TN2F/TN3-coded cross-reference rows. The 50 external rows are captured separately in relationship data; they are not merged into the local UK site dataset.
- Index-UK is updated 16 Dec 2022, while Sites-UK footer remains 2 Mar 2022. Evaluation/role differences (UK-01, UK-04/05, UK-20, UK-22) are preserved by component.
- [UK Stage 4b source-pair report](../docs/research-reports/uk-stage4b-source-pair-capture-2026-11-29.md).


- `relationships/uk-index-cross-catalog-occurrences-2022.jsonl` — 50 external-code row occurrences from Index-UK (9 TRIZ, 41 Around-TRIZ). These retain original TN2A/TN2F/TN3 codes and are not new UK site records or canonical identity merges.
- `schemas/cross-catalog-occurrence.schema.json` validates this source-occurrence structure.
- [UK Index cross-catalog occurrence report](../docs/research-reports/uk-index-cross-catalog-occurrences-2026-11-29.md).


- `relationships/uk-index-cross-catalog-resolution-2022.jsonl` — exact-code resolution of the 50 UK external-code occurrences against captured historical Index records. 49 occurrences map to 48 unique records; one remains unresolved (TN3A-04, whose source-case record is not captured).
- `schemas/cross-catalog-resolution.schema.json` validates the resolution dataset.
- [UK cross-catalog resolution report](../docs/research-reports/uk-index-cross-catalog-resolution-2026-11-29.md).


## TN3A2 targeted cross-reference record

- `historical-records/tn3a2/cross-referenced-index-records.jsonl` contains two targeted captures: TN3A2-14 (Skills You Need) and TN3A2-22 (Mind Tools), both relevant to UK Index external-code references.
- The source TN3A2 Index lists 194 sites; only TN3A2-14 and TN3A2-22 are imported at this stage. This is not a full TN3A2 dataset.
- [TN3A2 targeted captures report](../docs/research-reports/tn3a2-14-targeted-capture-2026-11-29.md).


- `relationships/mindtools-alias-candidate-2022.jsonl` — source-explicit cross-reference cluster for MindTools codes TN3A-04, TN3A2-22, TN3B-34 and TN3D-43. It is a strong same-site candidate, not a canonical merge; TN3A2-22, TN3B-34 and TN3D-43 have targeted records, while TN3A-04 remains uncaptured as an exact code record. A preliminary no-code TN3A MindTools row is captured separately.
- [MindTools cross-catalog identity candidate report](../docs/research-reports/mindtools-cross-catalog-identity-candidate-2026-11-29.md).


**TN3B targeted subset update (2026-11-29):** The TN3B Index subset now contains 10 records: four earlier TN2A cross-reference records plus six records added from the UK Index audit (TN3B-34, -30, -59, -45, -78, -77). TN3B-45, -59, -77 and -78 appear in the source's deleted-from-World-Catalogs section; TN3B-77 has a UK-vs-USA location discrepancy between the UK and TN3B indexes. This remains a partial TN3B import. See [UK cross-catalog resolution report](../docs/research-reports/uk-index-cross-catalog-resolution-2026-11-29.md).


**TN3C targeted subset update (2026-11-29):** The TN3C Index subset now contains 18 records: two earlier targeted records plus 16 records added from the UK Index audit (TN3C-22, -20, -21, -52, -63, -80, -81, -85, -68, -76, -101, -73, -45, -113, -117, -108). This remains a partial TN3C import. The registered ogjc host timed out; the same Index page on www.osaka-gu.ac.jp was accessible and used.


**TN3D targeted subset update (2026-11-29):** The TN3D Index subset now contains seven records: five earlier targeted captures plus TN3D-04 (Project Smart) and TN3D-43 (MindTools) added from the UK Index audit. TN3D-43's source note includes TN3A2-22 and TN3B-34. This remains a partial TN3D import.


**TN3E targeted subset update (2026-11-29):** The TN3E Index subset contains 13 records: one earlier targeted record plus 12 added from the UK Index audit (TN3E-06, -11, -15, -18, -27, -28, -33, -43, -53, -56, -45, -54). TN3E-45 and TN3E-54 are in the source's deleted-from-World-Catalogs section. This remains a partial TN3E import; the www.osaka-gu.ac.jp host was used after the registered ogjc host timed out.

- [TN3E Index rendered-row visibility audit](../docs/research-reports/tn3e-index-rendered-row-visibility-audit-2026-11-29.md): the primary Index rendering exposes only 60 rows and conflicts with its section/header counts.
- `src-tn3e-sites-primary-html-2022` / source-register S64 records the companion [Sites-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Sites-TN3E.html), updated 18 May 2022. It states that it basically corresponds to the Index and exposes 63 code-labelled anchors TN3E-01–TN3E-63. The current Index HTML exposes 62 rows; TN3E-20 is Sites-only, while the earlier 63-record Index transcription containing TN3E-20 is retained separately.
- `research-notes/tn3e-sites-code-inventory.jsonl` — 63 code-labelled rows, 63 unique sequential codes TN3E-01–TN3E-63; all 13 existing targeted Index codes are present. This is a code-presence inventory only; all row-level metadata capture remains pending. See [TN3E Sites companion-source re-access](../docs/research-reports/tn3e-sites-source-reaccess-2026-11-29.md).
- No full TN3E Index or Sites dataset has yet been created; the 13-record targeted Index subset remains unchanged.


## TN3A preliminary targeted record

- `historical-records/tn3a/preliminary-cross-reference-records.jsonl` contains the preliminary TN3A MindTools row (evaluation ○, same mindtools.com URL) without inventing a TN3A-04 code.
- `relationships/tn3a-preliminary-mindtools-to-tn3a-04-candidate.jsonl` links it to the later UK Index TN3A-04 occurrence as a candidate based on exact name and URL; the exact-code resolution remains unresolved.
- The linked detailed DOCX is registered but was not downloaded or inspected; the preliminary HTML count discrepancy (117 stated vs 68+40=108 visible/omitted) remains unresolved.
- [MindTools candidate report](../docs/research-reports/mindtools-cross-catalog-identity-candidate-2026-11-29.md).


- `relationships/tn3a-preliminary-mindtools-to-tn3a-04-candidate.jsonl` — candidate linkage from a no-code preliminary TN3A MindTools row to the later TN3A-04 UK Index occurrence; exact-code resolution remains unresolved.
- `schemas/preliminary-code-candidate.schema.json` validates this candidate relationship type.
- `historical-records/tn3a/preliminary-cross-reference-records.jsonl` preserves the preliminary row without inventing a code.


- [Repository-wide source-capture coverage matrix](../docs/research-reports/source-capture-coverage-matrix-2026-11-29.md) — dated snapshot of case-level historical-record and source-artifact coverage.


- `research-notes/tw-site-description-summaries.jsonl` — 11 separate non-verbatim summaries/notes (168 words total) linked to Taiwan Stage 3a historical records; no editorial summary remains in the raw records.
- [MY/TW Sites subset reconciliation report](../docs/research-reports/my-tw-sites-subset-reconciliation-2026-11-29.md).


- [DE Sites-DE source discovery report](../docs/research-reports/de-sites-source-discovery-2026-11-29.md) — source-page discovery and original 36 DE + 16 DEx scope; full narrative transcription is now complete.


## TN3E Sites metadata capture (29 November 2026)

- `historical-records/tn3e/sites-tn3e.jsonl` contains 63 code-labelled records (TN3E-01–TN3E-63), with structured metadata fields captured for all 63. The 63-code inventory is in `research-notes/tn3e-sites-code-inventory.jsonl`.
- Narrative fidelity is explicitly partial: 57 records have non-verbatim working summaries in `description_capture_summary_nonverbatim`; 6 have no substantive description captured; `raw_description` remains null for all 63. Do not treat summaries as historical quotations.
- The 13-record targeted Index subset has been compared with Sites: all 13 codes match; 10 records match across evaluation/name/URL/location/language/roles/search-page count; 3 have source differences (TN3E-33 URL trailing slash, TN3E-53 URL trailing slash, TN3E-54 role-label capitalization). Keep both source versions.
- TN3E-23's owner form is summarized and attributed to Bill Fowlkes, but verbatim field-level extraction is still pending. TN3E-62's personal-site-to-Mission-Barns transition is retained in the summary and requires separate historical identity states.
- See [TN3E Sites metadata capture and Index comparison](../docs/research-reports/tn3e-sites-metadata-capture-and-index-comparison-2026-11-29.md).


## TN3E Index complete rendered-table audit (29 November 2026)

- The primary Index page now exposes 63 code-labelled rows in its current browser-readable rendering: 6 ◎, 21 ○, 30 □ and 6 deleted. The four lists cover TN3E-01–TN3E-63 exactly once.
- `research-notes/tn3e-index-code-inventory.jsonl` preserves the 63 Index codes in Index row order and section placement. This is a code inventory, not yet a full field-level Index dataset.
- The earlier 60-row visibility estimate is superseded. The separate 14 △ and 1 △－ rows in the interim grade table are still not rendered as a complete separate table. The 95/96/92 source count discrepancies remain unresolved.
- See [TN3E Index complete rendered-table audit](../docs/research-reports/tn3e-index-complete-rendered-table-audit-2026-11-29.md).


## TN3E complete Index dataset (29 November 2026)

- `historical-records/tn3e/index-tn3e.jsonl` contains 63 Index table rows with Index-specific metadata and source order. The Index code inventory remains at `research-notes/tn3e-index-code-inventory.jsonl`.
- Full 63/63 Index–Sites comparison found 48 exact matches and 15 records with field differences (URL scheme/path/trailing slash, site-name spacing, language representation, role typo, and search-page count formatting/value). Preserve both page versions; do not overwrite either.
- The 63 visible Index rows are grouped 6/21/30/6. The aggregate 95/96/92 source count discrepancies and unrendered 14 △ + 1 △－ remain unresolved.
- See [TN3E Index capture and full Sites comparison](../docs/research-reports/tn3e-index-capture-and-full-sites-comparison-2026-11-29.md).


## TN3E preliminary candidate records (29 November 2026)

- `historical-records/tn3e/preliminary-country-worthy-candidates-2019.jsonl` captures the 13 visible △ rows and one △－ row (Azrights) from the 19 Sep 2019 preliminary survey HTML. The table heading says 14 △, so one △ candidate is not rendered in the accessible HTML. These rows have no TN3E codes in the source; codes remain null.
- The preliminary page states 186 search results, top 95 used, 91 neglected, and a 96-site heading; the interim grade groups sum to 92. The 17 － records are stated but not individually rendered in this HTML page.
- The source says a detailed DOCX is attached, but the exact download URL remains unexposed. No guessed URL has been used. See [TN3E preliminary candidate-list audit](../docs/research-reports/tn3e-preliminary-candidate-list-audit-2026-11-29.md).


## TN3D source-pair re-access (29 November 2026)

- Primary-host sources are registered as S66 (`src-tn3d-index-primary-html-2022`) and S67 (`src-tn3d-sites-primary-html-2022`). The original artifact IDs without `-primary-` remain attached to the earlier ogjc-host targeted subset.
- The Index source states 223 search results; original grade groups and interim grade groups each total 217; the simplified World Catalog says 140 ◎/○/□ entries. Preserve all three figures as distinct source claims.
- The Index's visible deleted table lists TN3D-73, TN3D-74, TN3D-89, TN3D-104, TN3D-131, TN3D-92 and TN3D-130. The Sites page separately notes TN3D-132 was deleted because it duplicated TN3D-82; this Index/Sites discrepancy remains open.
- Full row-level Index/Sites datasets are not yet imported. The existing TN3D cross-reference subsets remain targeted only: seven Index records and five Sites-description records.
- See [TN3D source-pair re-access and count audit](../docs/research-reports/tn3d-source-pair-reaccess-and-count-audit-2026-11-29.md).


## TN3D full capture checkpoint

The Index's stated 140 World Catalog total matches the arithmetic of its historical section totals (16 ◎ + 38 ○ + 86 □), but those headings do not prove current rendered section counts after 2022 re-evaluations. Full code inventory remains pending. The 223 search hits and 217 grade allocations are earlier, distinct counts. See [TN3D source-pair audit](../docs/research-reports/tn3d-source-pair-reaccess-and-count-audit-2026-11-29.md). Full TN3D Index and Sites datasets are still pending; the existing cross-reference subsets must remain unchanged.


## Byte-preserving source captures

Original source-page response bodies and directly linked case-specific source documents are stored separately from normalized historical records under `data/source-captures/<case-code>/<capture-id>/`. Each capture folder contains the downloaded original bytes plus `capture-manifest.json` with source URL, HTTP metadata, byte count and SHA-256. Do not edit captured files in place; create a new timestamped capture for a later retrieval. The first TN3D capture is `data/source-captures/tn3d/20261129T030225Z/` (Index HTML, Sites HTML, and linked source documents). Only the DOCX whose filename identifies TN3D is the TN3D working manuscript; other linked DOCX files are shared navigation links and are retained with their exact URLs in the manifest.


## Remaining TN3 byte-preserving captures (29 November 2026)

The following original response bodies are archived separately from extracted historical records:

- `data/source-captures/tn3-remaining/20261129T030803Z/`
- Eight HTML files: Index and Sites for TN3A2, TN3B, TN3C and TN3E.
- Four explicitly linked case-specific manuscript DOCX files in `manuscripts/`.
- Two JSON manifests record original URLs, HTTP response metadata, byte counts and SHA-256 checksums.
- All 12 downloads returned HTTP 200. The shared French preliminary-survey DOCX link appearing in the page navigation was excluded because it is not a case-specific manuscript.
- Captured bytes are immutable. Later retrievals belong in a new timestamped folder; never overwrite a prior capture.

The capture is documented in [the 29 November activity log](../logs/2026-11-29.md). The archival workflow definitions are in `.github/workflows/archive-remaining-tn3-source-pages.yml` and `.github/workflows/archive-remaining-tn3-documents.yml`.


## First machine extraction of the TN3 Index/Sites source pairs (29 November 2026)

The byte-preserved HTML captures have now been extracted into separate, loss-aware JSONL datasets. These are source extractions, not normalized current catalogue records:

- `data/extracted-source-records/<case>/index-records.jsonl` — full source-row extraction.
- `data/extracted-source-records/<case>/index-fields.jsonl` — named field mapping (evaluation, name, visible URL, actual URL href, location, language, coded roles, description, note and search-page count), retaining the original cells and row HTML.
- `data/extracted-source-records/<case>/sites-records.jsonl` — source record anchor, metadata, description/note blockquote and links.
- `data/extracted-source-records/extraction-summary.json`

Coverage from the captured pages:

| Case | Index rows | Sites records |
|---|---:|---:|
| TN3D | 139 | 140 |
| TN3A2 | 95 | 95 |
| TN3B | 102 | 102 |
| TN3C | 118 | 118 |
| TN3E | 63 | 63 |
| **Total** | **517** | **518** |

Every extracted record has a unique original site code within its source pair. The sole remaining Index/Sites code-set difference is TN3D-132: it is present in the Sites source and absent from the Index source, consistent with the Sites page's explicit note that it was deleted as a duplicate of TN3D-82. No code has been synthesized to force a match.

The Index extraction retains row order, source section anchor, cell text, cell HTML, anchor destinations and the complete row fragment. The Sites extraction retains record order, original code anchor, metadata paragraph, description/note blockquote, following HTML fragments and links. Source captures remain unchanged and authoritative. Some rows have no substantive description blockquote; this is preserved as an empty source field, not filled by inference.

The parser is `scripts/extract_historical_source_pages.py`; the repeatable workflow is `.github/workflows/extract-tn3-historical-records.yml`. Re-run extraction after a new capture only by updating the explicit source mapping in the script. Existing curated files under `data/historical-records/` have not been overwritten.

See [the dated extraction log](../logs/2026-11-29.md) for the capture references and extraction verification.


## Byte-preserving TN3 original source archive (29 November 2026)

- `source-captures/tn3-remaining/20261129T035559Z/` preserves the original Index and Sites HTML response bodies for TN3A2, TN3B, TN3C and TN3E (eight files, all HTTP 200).
- The capture manifest records the requested/final URLs, response headers, byte counts and SHA-256 checksums. The files are archived as-is; they are not normalized HTML or derived transcriptions.
- The earlier TN3D Index/Sites source pair is preserved at `source-captures/tn3d/20261129T030225Z/`.
- Corresponding artifact metadata is registered in `source-artifacts.jsonl`; see [the archive report](../docs/research-reports/tn3-remaining-original-source-archive-2026-11-29.md).
- Raw source preservation and structured historical records are separate. A raw capture does not imply a complete structured import or resolve source count discrepancies.


## Repository-wide raw HTML source archive (29 November 2026)

- `source-captures/unarchived-html/20261129T035758Z/` preserves 37 additional original HTML response bodies across JP, TN2A, TN2F, TN3A, TN3E, MY, DE, KR, TW, UK, RUL and WORLD/WORLD-A.
- The capture manifest contains source URLs, final URLs, HTTP response metadata, byte counts and SHA-256 checksums. Every archived path and byte count was checked against the Git tree.
- `source-artifacts.jsonl` now has 55 unique records; 47 have a `raw_archive` reference. Two old TN3D ogjc mirror URLs failed TLS hostname verification; their equivalent primary www-host pages are archived separately, and the failed aliases are explicitly recorded as such.
- Six remaining unarchived artifact records are non-HTML (DOCX/PDF/web article) and require their own source-preserving capture path. See [repository-wide HTML source archive report](../docs/research-reports/repository-wide-html-source-archive-2026-11-29.md).


## Remaining DOCX/PDF original source archive (29 November 2026)

- `source-captures/unarchived-binary/20261129T040029Z/` preserves five additional DOCX/PDF response bodies byte-for-byte; all five requests returned HTTP 200.
- The previously inaccessible TN2A preliminary DOCX and TN3A preliminary DOCX were successfully retrieved in this batch.
- The DE-03 owner-introduction PDF and two Korea WTSP project PDFs are also preserved as original binaries.
- The source-artifact register now has 64 unique records: 58 records have a primary `raw_archive` reference, plus three additional archive-copy references; 61 archive file references in total. Six old TN3C/TN3D/TN3E ogjc URLs remain explicit failed aliases; their equivalent primary-host pages are archived under distinct IDs.
- See [remaining DOCX/PDF source archive report](../docs/research-reports/remaining-docx-pdf-source-archive-2026-11-29.md).


## Taiwan LinkedIn announcement raw capture (29 November 2026)

- The public Taiwan Stage 3a announcement page is preserved byte-for-byte at `source-captures/unarchived-html/20261129T040157Z/TW/src-tw-stage3a-linkedin-announcement-2024/`.
- The response returned HTTP 200, `text/html`, 197,628 bytes; SHA-256 is `c4058203cea2931b6a64b5a3b5d15c7ac0189ba493fd53027f3657a46da7c244`.
- Repository-wide integrity check: all 61 source-artifact archive file references (including two duplicate manuscript copies) exist in the Git tree and their byte sizes match the registered metadata.


## Linked original source assets — discovery and capture in progress

- The workflow `.github/workflows/archive-linked-source-assets.yml` scans every archived registered HTML source page for linked documents, images, archives, audio and video, resolves relative URLs against the original page URL, and preserves each unique response body without transformation. Completed 29 Nov 2026: 180 unique linked URLs discovered, 9 already archived as source artifacts, 158 newly archived from original linked URLs, 12 valid primary-host recoveries after old-ogjc-host TLS failures, and one unresolved soft-404 image. All 158 original-host files and 12 valid alternate-host copies are present in the Git tree with matching byte sizes. `data/linked-assets.jsonl` provides 180 individually addressable records and provenance. The capture manifests remain authoritative for exact HTTP provenance; these files are separate from the 64 registered source-page artifacts. See [linked source assets archive report](../docs/research-reports/linked-source-assets-archive-2026-11-29.md).


## TN3A2 complete visible source-pair extraction

- `historical-records/tn3a2/index-tn3a2.jsonl` — 95 visible historical Index rows.
- `historical-records/tn3a2/sites-tn3a2.jsonl` — 96 visible Sites anchors and description blocks.
- `historical-records/tn3a2/extraction-manifest.json` and `extraction-report.md` — code-level comparison and source count statements.

95 codes match between Index and Sites; TN3A2-07 appears only in Sites. The Index's visible TN3A2-20a row is retained as its own record even though its hyperlink target points to TN3A2-20. The page's Yahoo search-result total (194) and displayed evaluation subtotal (170) remain separate unresolved source claims. Raw HTML row/block fragments are retained in the extracted records, and original response bodies remain in the source-capture archive. This is a historical transcription, not current website verification.


## TN3B complete visible source-pair extraction

- `historical-records/tn3b/index-tn3b.jsonl` — 97 visible historical Index rows.
- `historical-records/tn3b/sites-tn3b.jsonl` — 99 visible Sites anchors and description blocks.
- `historical-records/tn3b/extraction-manifest.json` and `extraction-report.md` — code-level comparison and source count statements.

All 97 Index codes match Sites anchors; TN3B-09 and TN3B-15 appear only in Sites. The Index's Yahoo search-result total (194) and displayed evaluation subtotal (189) differ by five; this source-level discrepancy remains unresolved. Raw HTML row/block fragments are retained alongside extracted text. This is a historical transcription, not current website verification.


## TN3C complete visible source-pair extraction

- `historical-records/tn3c/index-tn3c.jsonl` — 99 visible historical Index rows.
- `historical-records/tn3c/sites-tn3c.jsonl` — 99 visible Sites anchors and description blocks.
- `historical-records/tn3c/extraction-manifest.json` and `extraction-report.md` — code-level comparison and source count statements.

All 99 Index codes match Sites anchors. The Index's Yahoo search-result total (194) and displayed evaluation subtotal (206) differ by 12, with the subtotal exceeding the search-result count; this source-level discrepancy remains unresolved. Raw HTML row/block fragments are retained alongside extracted text. This is a historical transcription, not current website verification.


## TN3D complete visible source-pair extraction

- `historical-records/tn3d/index-tn3d.jsonl` — 139 visible historical Index rows.
- `historical-records/tn3d/sites-tn3d.jsonl` — 140 visible Sites anchors and description blocks.
- `historical-records/tn3d/extraction-manifest.json` and `extraction-report.md` — code-level comparison and source count statements.

139 codes match; TN3D-132 appears only in Sites. The Index's Yahoo search-result total (223) and displayed evaluation subtotal (217) differ by six. The source's stated World Catalog subset of 140 corresponds to the 140 visible Sites anchors, while the Index exposes 139 rows. Raw HTML row/block fragments are retained alongside extracted text. This is a historical transcription, not current website verification.


## TN3E source-visible raw HTML extraction

- `historical-records/tn3e/source-visible/index-tn3e.jsonl` — 62 rows visible in the captured primary-host Index HTML.
- `historical-records/tn3e/source-visible/sites-tn3e.jsonl` — 63 Sites anchors/description blocks.
- `historical-records/tn3e/source-visible/extraction-manifest.json` and `extraction-report.md` — exact code comparison and count statements.

62 codes match; TN3E-20 is visible only in Sites. The pre-existing 63-row Index dataset also contains TN3E-20, but that code is not visible in the captured Index HTML. The earlier structured dataset is preserved separately and not overwritten. The Index declares 186 search results, says the top 96 are used, and displays evaluation subtotals of 92 (four-count gap against top-96). Raw row/block HTML is preserved in the source-visible extraction.


## TN3A preliminary DOCX structural and candidate extraction

The original TN3A preliminary working DOCX is preserved byte-for-byte at `source-captures/unarchived-binary/20261129T040029Z/TN3A/` (106,297 bytes; SHA-256 `ac8aca6a7d8a2b2a6034bf4ae6d44e62cbd10695010f344b26754222b00211f1`). Structural extraction is under `extracted-source-records/tn3a/`:

- `preliminary-docx-blocks.jsonl` — 577 paragraph blocks in source order, with raw OOXML.
- `preliminary-site-candidates.jsonl` — 68 preliminary candidate records with their following paragraph blocks and raw OOXML.
- `preliminary-docx-table-rows.jsonl` — empty because the source DOCX has no tables.
- `preliminary-docx-manifest.json` and `candidate-extraction-manifest.json` — byte checksum and source count statements.
- One embedded image is preserved separately under `source-captures/tn3a-docx-media/`.

This is a preliminary survey, not a final TN3A Index/Sites pair. The source states 117 sites listed, 68 evaluated, and 40 quick-evaluated omitted (68+40=108, leaving a 9-site gap). No final TN3A catalog codes were assigned; the MindTools-to-TN3A-04 candidate relationship remains unverified.


See `historical-records/kr/sites-kr-extraction-report.md` for the source-code crosswalk and extraction counts. Existing non-verbatim editorial summaries are retained as separate fields; original source prose is stored in `raw_description`.


## Japan Sites-JP raw HTML enrichment

All 26 Sites-JP anchors match the existing 26 historical records. The existing manual `raw_description` text is retained unchanged; source HTML description text is stored separately as `raw_description_from_html`, with source line HTML, description paragraph HTML and complete source block HTML in `raw_record`. 21/26 manual descriptions match after whitespace normalization; five differences (JP-01, JP-09, JP-10, JP-29, JP-58) are documented in `sites-jp-html-enrichment-report.md` and remain unresolved rather than overwritten.


## Taiwan Stage 3a site-form extraction

All 11 source-present forms in the combined Taiwan Stage 3a page are transcribed into the existing `historical-records/tw/sites-tw.jsonl` records with `raw_description_from_html`, source line HTML, description paragraph HTML and complete source block HTML. The 22 △ Index entries have no source forms and remain Index-only. The TW-48 form anchor is TW-48 while its body prints TW-15; both values are retained. See `historical-records/tw/sites-tw-extraction-report.md`.
