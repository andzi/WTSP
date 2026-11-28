# Japan index import — quality report

**Research/capture timestamp:** 2026-11-29T01:52:00+02:00  
**Source publication/version:** Index-JP.html, posted 26 July 2019; updated 22 August 2021  
**Source URL:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-D-jp/Index-JP.html  
**Repository dataset:** `data/historical-records/jp/index-jp.jsonl`

## 1. Import result

The rendered historical HTML index has been transcribed into one historical record per source row.

| Measure | Result |
|---|---:|
| Total rows | 26 |
| A — TRIZ | 12 |
| C — Around-TRIZ | 14 |
| Unique original site codes | 26 |
| Duplicate codes within this index | 0 |
| Rows with a URL value | 26 |
| Rows with a historical evaluation | 26 |
| Rows with role values | 26 |
| Rows with a description-availability flag | 26 |
| Rows with a site-search page count | 5 |
| Rows with blank site-search page count | 21 |
| Rows with a note / cross-reference | 2 |
| Rows with a close-introduction reference | 2 |

The original row sequence is retained through `source_row_order`. The two catalog families are preserved separately. Blank cells are represented as `null`; they are not inferred or filled.

## 2. Historical description-availability values

The index contains the following original values:

| Source value | Count |
|---|---:|
| `Y` | 13 |
| `Y (short)` | 11 |
| `Y(b)` | 1 |
| `Desc. (b)` | 1 |

These are retained as source strings, not normalized into a single yes/no value. In particular, `Desc. (b)` on JP-10 is not silently converted to `Y`.

## 3. Cross-reference observations

- JP-01 carries the note `Including: TN3B-08`.
- JP-19 carries the note `Including: TN3D-42`.
- JP-01 and JP-10 have separate close-introduction references.
- These references are not additional rows in the Japan index and must be captured as linked source artifacts/records where available. They are not grounds for deduplication.

## 4. Data-quality findings and cautions

1. **No duplicate site codes inside this index.** This does not imply that these sites do not recur in other country or survey-case source artifacts.
2. **21 blank search-count cells.** These are retained as null, not interpreted as zero.
3. **Historical spelling and labels matter.** The source includes apparent typographical forms such as `Develped`, `generting`, `Instititue` and `Advaced`; source transcription should preserve these in the historical layer. Editorial corrections belong only in a separately versioned current description.
4. **JP-10 language-code discrepancy:** the index uses `jp`; its Site Description Form on Sites-JP.html uses `ja` for Japanese. Preserve both source values and investigate the historical code-table convention before normalization.
5. **Index and descriptions are separate source artifacts.** A row's description flag does not prove that the corresponding description is complete, current or owner-authored.
6. **Historical grades are not current evaluations.** No present-day website status or editorial quality judgment is inferred from this import.

## 5. Capture fidelity and validation

- Capture method: manual transcription from the rendered HTML page.
- Fidelity: `transcribed_unverified`; the original XLSX has not been downloaded and compared.
- All 26 JSONL lines parse as JSON objects.
- All 26 records have unique historical record IDs and original site codes.
- Dataset fields are aligned with the historical-record schema, including the added capture timestamp and source row-order fields.
- URL strings are historical source values; they have not been checked for current availability or canonical redirects.

## 6. Companion site-description capture status

A partial metadata capture has now been created for all 26 anchors in Sites-JP.html (12 A/TRIZ and 14 C/Around-TRIZ). Location, language, roles and available page-level metadata have been recorded; the two detailed Site Description Forms for JP-01 and JP-10 have also been captured. The JP-10 source discrepancy remains visible: the page header/index uses `jp`, while its Site Description Form says `ja` for Japanese.

The narrative prose is **not yet stored as raw historical description text**. To avoid presenting paraphrases as source quotations, 26 editorial summaries are stored separately in `data/research-notes/jp/site-description-summaries.jsonl`, explicitly labeled non-verbatim. In `sites-jp.jsonl`, `raw_description` remains null until exact source wording is transcribed. The historical records are marked partial.

## 7. Separately linked owner introductions

The Sites-JP page explicitly links two close introductions, now registered as separate source artifacts:
- JP-01: Toru Nakagawa, dated 12 Feb 2020 and posted 13 Feb 2020. The English page contains a detailed introduction and selected articles.
- JP-10: Kazuya Yamaguchi, dated 31 Aug 2020 and posted 29 Sep 2020. The Japanese page includes the third-party introduction, the owner standard form, and an owner-authored detailed introduction described in Nakagawa's editor note as 16 A4 pages.

Both pages were reached through the explicit links on Sites-JP.html. Their raw HTML files are not yet archived; an attempted download of the JP-01 page failed. These artifact registrations preserve discovery and attribution but do not claim a file capture or checksum.

## 8. Original companion files — unresolved

The source page explicitly names `Index-JP.xlsx` and `Sites-JP.docx`, but those filenames appear as companion-file references rather than retrievable direct links in the accessible page representation. A search for the exact filenames surfaced the HTML index, not verified binary downloads.

**Do not guess a directory path or claim the binary files are archived.** The XLSX/DOCX files remain unacquired and without checksums. The next acquisition attempt must use a verifiable link or another independently verifiable source location.

## 9. Next work

1. Complete the matching `Sites-JP.html` historical record set for all 26 codes, retaining description text, form fields, authorship/date and anchor locators.
2. Compare each site-description entry against its index row and report discrepancies without overwriting either source.
3. Capture the two close introductions as separate artifacts if their explicit links resolve.
4. Continue verified retrieval attempts for the original XLSX/DOCX; do not guess paths.
5. Validate the full Japan pair before treating Japan as the first complete source-pair import.
