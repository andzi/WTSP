# TN2F full visible Index/Sites import — capture and quality report

**Capture timestamp:** 2026-11-29T02:18:40+02:00  
**Source survey:** Toru Nakagawa, TRIZ in USA, English (TN2F)  
**Original publication:** 28 July 2019  
**Index source update:** 22 August 2021  
**Sites source update:** 1 August 2022  
**Status:** Full visible table metadata captured; narrative-description transcription remains partial.

## 1. Scope clarification: 68 is not the paired-page row count

The Index page says that 68 sites were rearranged after omitting 22 irrelevant/neglected sites from 91 search results. Its top summary allocates those 68 as 6 ◎, 11 ○, 27 □ and 24 △.

The actual paired World Catalog table sections on both Index and Sites pages contain:
- 7 ◎ rows (TN2F-01 to TN2F-07)
- 10 ○ rows (TN2F-08 to TN2F-17)
- 27 □ rows (TN2F-18 to TN2F-44)

Thus the paired Index/Sites pages contain **44 visible site records**, all in the ◎/○/□ World Catalog sections. The 24 △ country-worthy sites account for the difference between 44 and the page's aggregate 68-site count; they are not shown as rows in these paired World Catalog tables. Do not expect 68 anchors in Sites-TN2F.html.

There is a separate grade-summary discrepancy: the top summary says 6 ◎ and 11 ○, while the visible sections show 7 ◎ and 10 ○. Both distributions have 17 ◎/○ sites; the 27 □ and 24 △ counts are unchanged. Preserve both source statements. The visible table's actual row count is 44.

## 2. Earlier preliminary source — all 68 rows now recovered

The original 2019 preliminary survey page is a separate artifact: [eWTSP-News2019-Pre2F-USA-English-190327.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-B3-News2019/eWTSP-News2019-Pre2F-USA-English-190327.html). It explicitly lists 68 rows (6 ◎, 11 ○, 27 □, 24 △), with the 22 irrelevant/neglected results omitted. All 68 preliminary rows are now captured separately in `data/historical-records/tn2f/preliminary-2f-2019.jsonl`. No TN2F-## codes are assigned in this preliminary source; `original_site_code` is null for all 68 records.

A second rendering of the preliminary page is preserved as `data/historical-records/tn2f/preliminary-2f-2020-copy.jsonl`. It is located in the TN2F catalog folder and reports a 2 May 2020 update. Its 68 rows are stored as a separate source observation. The rendered table differs from the 2019 B3-News page at TN2F preliminary row 4: the Ideation International URL is HTTP in the 2020 copy and HTTPS in the 2019 source. Raw HTML binaries and the companion DOCX have not been acquired.

A domain-level comparison shows that all 44 later final Index rows have a hostname match in the 2019 preliminary dataset. Three final rows encounter repeated preliminary hostnames because the source separately lists SlideShare and IET under the IET URL, and GoodReads and Routledge under the Routledge URL. Preserve these as separate source observations. TN2F-04 differs by URL scheme between the preliminary and later final Index. This is a preliminary crosswalk, not an identity merge.

## 3. Captured final paired datasets

- `data/historical-records/tn2f/index-tn2f.jsonl`: 44 Index rows, TN2F-01 through TN2F-44, in source order.
- `data/historical-records/tn2f/sites-tn2f.jsonl`: 44 matching Sites anchors, TN2F-01 through TN2F-44, in source order.
- The previous six-record cross-reference subsets remain unchanged:
  - `cross-referenced-index-records.jsonl`
  - `cross-referenced-site-descriptions.jsonl`
  - six directional relationships remain a distinct cross-reference dataset.

The new pair is separate from the targeted subset so that the original scope and earlier work remain auditable.

## 4. Preliminary-to-final version crosswalk

The 2019 preliminary list and the 2020 catalog-folder copy each have 68 rows. The first 44 rows correspond in sequence to the 44 later coded Index records TN2F-01 through TN2F-44. The 24 △ rows remain only in the preliminary versions. An 88-link crosswalk is stored in `data/relationships/tn2f-preliminary-to-final-crosswalk.jsonl`: 44 links from the 2019 preliminary version and 44 from the 2020 copy. Crosswalk links preserve source-version differences and do not merge records.

The 2019 preliminary-to-final comparison identifies these visible changes:

| Final code | Preliminary value | Later Index value |
|---|---|---|
| TN2F-04 | HTTPS Ideation International URL | HTTP URL |
| TN2F-07 | ○ | ◎ |
| TN2F-09 | ○ | ○L←○ |
| TN2F-10 | ○ | ○L←○ |
| TN2F-14 | Name “SpringerLink”; grade ○ | Name “Springer : SpringerLink”; grade ○L←○ |
| TN2F-15 | ○ | ○□←○ |
| TN2F-17 | ○ | ○L←○ |
| TN2F-18 | □ | ○L←□ |
| TN2F-29 | □ | ○←□ |
| TN2F-37 | □ | ○L←□ |

The crosswalk uses sequence position together with site label and URL evidence. Hostname-only matching would be ambiguous for the IET and Routledge domains, which occur under multiple names in the preliminary table.

## 5. Source-level differences observed

The paired pages should not be flattened into one record. Confirmed differences in the rendered source include:

| Site code | Index observation | Sites observation |
|---|---|---|
| TN2F-03 | Role list shows knowledge sharing | Adds term dictionaries |
| TN2F-11 | Role list shows knowledge sharing | Adds social networks |
| TN2F-12 | Role list shows knowledge sharing | Adds social networks |
| TN2F-14 | Name “Springer : SpringerLink” | Name “SpringerLink” |
| TN2F-17 | Location label is normal | Rendered Sites text contains “Locaion” |
| TN2F-29 | Evaluation string “○←□” | Later form records “〇 ←□” and explains correction from □ to 〇 |
| TN2F-36 | Role list omits multimedia presenter | Sites row adds multimedia presenters |

TN2F-10 is labeled SlideShare but carries `https://www.theiet.org/` in both pages. TN2F-11 is labeled GoodReads but carries `https://www.routledge.com/` in both pages. Preserve both name/URL mismatches as source observations, not corrections.

This comparison is based on the rendered source text captured in this session. A complete machine-diff of original HTML files is not available because raw HTML binaries and companion DOCX files have not been acquired.

## 6. Description coverage and fidelity

The Sites page editor's note (3 August 2019) explicitly says descriptions were not documented well because the survey prioritized covering more sites. The rendered page contains narrative/form material for seven entries: TN2F-04, TN2F-06, TN2F-07, TN2F-11, TN2F-12, TN2F-15 and TN2F-29.

On 29 November 2026 at 03:57 +02:00, the seven description-bearing entries were transcribed into the corresponding historical Sites records' `raw_description` fields. The transcription preserves the source's wording, attribution/date strings and notable typographical or name/URL inconsistencies; it is marked `transcribed_unverified` because the original HTML binary and companion DOCX have not been acquired and compared. The seven earlier non-verbatim summaries remain separate editorial records in `data/research-notes/tn2f-site-description-summaries.jsonl`, in accordance with D-017; they are not substituted for historical prose.

Coverage is now 7/44 Sites records with narrative/form text captured and 37/44 with no individual prose exposed in the rendered page capture. This does not imply the remaining 37 sites have no descriptions elsewhere; the page editor explicitly anticipated later collaborative descriptions. The TN2F-06 and TN2F-07 standard forms and linked close introductions still require separate source-artifact capture. TN2F-29's detailed form is represented in its raw description field, including its writer/date and historical evaluation correction note.

## 7. Validation

- 2019 preliminary survey JSONL: 68 records; grade distribution 6 ◎, 11 ○, 27 □, 24 △; no original site codes assigned.
- 2020 catalog-folder copy JSONL: 68 records; no original site codes assigned; TN2F preliminary row 4 URL scheme differs from 2019 source.
- Index JSONL: 44 records; code sequence TN2F-01…TN2F-44; no duplicate site codes.
- Sites JSONL: 44 records; code sequence TN2F-01…TN2F-44; no duplicate site codes.
- Pair correspondence: 44/44 codes match in source order.
- Source artifacts: Index and Sites remain separate manifest entries (S30/S31).
- The six prior targeted cross-reference records and relationships were not overwritten.
- The 24 △ candidates are captured in the separate 2019 preliminary survey dataset; they are not part of the later 44-row paired World Catalog tables.

## 8. Sources

- [Index-TN2F.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN2F-USAEnglish/Index-TN2F.html)
- [Sites-TN2F.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN2F-USAEnglish/Sites-TN2F.html)
- [2019 preliminary 2F survey page](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-B3-News2019/eWTSP-News2019-Pre2F-USA-English-190327.html)
- [2020 catalog-folder copy of preliminary 2F page](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN2F-USAEnglish/eWTSP-News2019-Pre2F-USA-English-190327.html)
- [World Source Documents register](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html)

## 9. Remaining work

1. Complete transcription of the narrative descriptions and the TN2F-06/TN2F-29 forms, within source-use limits and with attribution.
2. Obtain and checksum the companion DOCX source if accessible.
3. Run a full independent field-by-field comparison from raw HTML snapshots when acquired.
4. Complete a field-by-field crosswalk between the 68 preliminary records and 44 later coded Index/Sites records, preserving grade changes, URL changes, repeated domains and identity ambiguity.
