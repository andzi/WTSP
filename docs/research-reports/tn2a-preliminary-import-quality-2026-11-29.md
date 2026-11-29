# TN2A preliminary survey (2A) — import quality report

**Capture timestamp:** 2026-11-29T01:57:53+02:00  
**Historical source:** Toru Nakagawa, preliminary survey dated 15–16 March 2019; posted 18 March and updated through 7 April 2019.  
**Transcribed source URL:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN2A-English/eWTSP-News2019-Pre2A-English-190315.html  
**Original B3-News page independently verified:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-B3-News2019/eWTSP-News2019-Pre2A-English-190315.html  
**Dataset:** `data/historical-records/tn2a-preliminary/index-2a-english-world.jsonl`

## 1. Scope and source identity

This is the **preliminary Internet Search (2A)** for English-language TRIZ-related sites worldwide. It is an intermediate research artifact, not the later final TN2A Index/Sites source pair listed in the 2023 Source Documents register.

The source describes its search method as:
- Keyword: TRIZ.
- Target site language: English.
- Target location: worldwide / not specified.
- Searcher location: neutral (not used; conducted from Japan).
- Search engine: Yahoo.Japan.
- Browser: Firefox.
- One representative page per site, with an internal-site TRIZ search link and a count of hit pages.
- The surveyor visited sites quickly, inspected home/About/representative pages and assigned tentative historical WTSP grades.

The source reports 106 sites found and grade totals of ◎ 6, ○ 13, □ 29, △ 33 and － 25. It says the top 81 sites are listed and that － sites are omitted.

## 2. What is visible in the accessible HTML table

The original B3-News HTML page exposes **62 site rows** in its full rendered table (719 extracted lines), matching the 62-row count in the separately registered catalog-folder capture. The 62 visible rows are transcribed into the repository:

| Historical grade | Declared count in page | Visible rows transcribed |
|---|---:|---:|
| ◎ | 6 | 6 |
| ○ | 13 | 13 |
| □ | 29 | 28 |
| △ | 33 | 15 |
| － | 25 | 0 (explicitly omitted) |
| **Total top-ranked** | **81** | **62** |

There is an unresolved difference of **19 rows** between the stated 81 top-ranked sites and the 62 rows visible in the accessible HTML extraction. The accessible HTML itself does not expose the remaining 19 rows. The missing portion is exactly 1 □ and 18 △ relative to the declared grade totals. Do not invent the missing rows or treat the 62-row capture as a complete 81-row list. The original source page links to a DOCX containing the original 106 search outputs; that exact link target is verified, but the file could not be downloaded. The missing preliminary □ row may be the same underlying record implied by the later final Index's 24 □ section header but absent from its 23 visible □ rows; this is a cross-source arithmetic hypothesis, not a verified identity.

## 3. Dataset structure and fidelity

- 62 historical records, one per visible table row.
- 6 ◎, 13 ○, 28 □ and 15 △.
- No original site codes are assigned in this preliminary table. The dataset uses project-generated record IDs and source locators such as `table-row:1`; `original_site_code` is null.
- Raw URL strings, including visible spaces, malformed-looking text and missing schemes, are retained as shown. They have not been normalized or checked.
- Search hit counts are historical source strings, not current measurements.
- The source table contains no site descriptions; `raw_description` is null.
- The historical evaluation grades are retained as source values and are not current editorial evaluations.

## 4. Data-quality observations

1. **Declared versus visible count:** 19 of the stated top 81 rows are not visible in the accessible HTML extraction.
2. **Grade discrepancy:** the visible table shows 28 □ rows against the declared 29 and 15 △ rows against the declared 33.
3. **Raw URL anomalies:** examples include leading spaces before URLs and the displayed LUT University string `whttps://ww.lut.fi/`. These are preserved, not repaired.
4. **Historical search counts:** values such as 68,600 for YouTube or 0 for TRIZ XXI reflect the 2019 survey and its search conditions; they are not current relevance or quality measures.
5. **No descriptions:** the source says this was a preliminary search/listing stage and asks for later 5–10 line site introductions.

## 5. Related DOCX

The preliminary page contains an explicit link to the Word source file:
`SearchTRIZ-Yahoo-World-inEnglish-190315A.docx`

The verified link is:
https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-Outputs-PreSearch-2nd/SearchTRIZ-Yahoo-World-inEnglish-190315A.docx

Following the explicit page link resolved the exact URL above. The web retrieval returned an unsupported-content-type error and the container download failed due unavailable network access. No local DOCX file or checksum was created. Its acquisition status is link-verified but unacquired, not archived.

## 6. Next steps

1. Acquire the linked DOCX through an available verified file-transfer route; its exact URL is already known, so do not guess alternate filenames or paths.
2. Compare the DOCX's original 106 search outputs and the 81 top-ranked candidates against the 62 visible HTML rows; identify the missing 1 □ and 18 △ records only from that source.
3. Locate and separately capture the later final TN2A Index-TN2A.html and Sites-TN2A.html artifacts through explicit verified links.
4. Compare the preliminary survey rows against final TN2A records without overwriting either source.
5. Keep all current website verification and current editorial evaluation separate from this 2019 survey.


## 7. Count-gap re-investigation checkpoint — 2026-11-29

The original preliminary HTML page was reopened. Its editor note states 106 search results, with 81 top-ranked sites intended to be listed (6 ◎, 13 ○, 29 □, 33 △) and 25 － sites omitted. The rendered HTML table exposes 62 rows: 6 ◎, 13 ○, 28 □ and 15 △. Thus 19 top-ranked rows are not exposed in the HTML (one □ and 18 △). The source's stated 81-row total and the visible-table count are both preserved.

The exact companion DOCX link remains verified. A fresh retrieval attempt again failed because the document endpoint was not available through the current retrieval route; the binary and checksum remain unavailable. No missing records are fabricated. See also the final-pair report for the separate one-□ discrepancy.
