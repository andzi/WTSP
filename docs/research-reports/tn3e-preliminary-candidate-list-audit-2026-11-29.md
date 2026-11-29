# TN3E preliminary survey candidate-list audit

**Audit timestamp:** 2026-11-29T05:30:00+02:00  
**Session:** TN3E-PRELIMINARY-COUNT-AUDIT-001  
**Repository:** `andzi/WTSP`, branch `main`  
**Primary source:** [Preliminary Internet Search (3E), 19 September 2019](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-B3-News2019/eWTSP-News2019-Pre3E-Patent-190919.html)  
**Source author/editor:** Toru Nakagawa  
**Status:** Preliminary HTML candidate rows captured; the page's own stated count of 14 △ entries exceeds the 13 △ rows visibly rendered.

## 1. What the preliminary page says

The source states:
- 186 sites were returned by the Yahoo Japan search.
- The top 95 were used; 91 remaining sites were not visited.
- The heading calls the results a list of 96 sites.
- The simplified results heading says 95 sites were rearranged.
- Interim grade counts are ◎ 5, ○ 13 plus ○□ 5, □ 29 plus □△ 8, △ 14 plus △－ 1, and － 17.
- Those interim groups sum to 92, not 95 or 96.

The detailed HTML tables visibly render:
- 5 ◎ rows.
- 13 ○ rows plus 5 ○□ rows.
- 29 □ rows plus 8 □△ rows.
- 13 △ rows, despite the heading saying 14.
- 1 △－ row.
- 17 － is stated in the interim count, but no complete 17-row table is rendered in this HTML page.

## 2. Candidate rows captured

File: `data/historical-records/tn3e/preliminary-country-worthy-candidates-2019.jsonl`

- 13 visible △ rows captured in source order.
- 1 visible △－ row captured (Azrights).
- 14 total visible records.
- No TN3E site codes are displayed for these rows; `original_site_code` remains null.
- The source table contains site name, URL, search-page count, location, language and roles, but no individual narrative descriptions for these △/△－ rows.
- The 14th △ row implied by the heading is not visible; no identity or code has been inferred.

## 3. Why this matters for the final Index/Sites pair

The later Index and Sites pages each contain 63 code-labelled records TN3E-01–63. The preliminary survey also includes a country-worthy △ group and a △－ row that are not represented as a separate complete 15-row table in the later Index rendering. The preliminary HTML exposes only 13 of the 14 stated △ candidates.

This is a distinct source component and must not be merged into the final 63 coded records without a verified code cross-reference. The preliminary candidate list should remain separately preserved.

## 4. DOCX source recovery

The preliminary page explicitly says a DOCX is attached with more detailed records and includes a “Download the .docx file” reference. The exact download URL is not exposed as a numbered link in the current browser-readable extraction, and no direct URL has been guessed. Search and source-register checks have not yet recovered a verifiable direct DOCX URL.

The DOCX is likely the best next source to resolve:
- the missing 14th △ row;
- the 17 neglected/－ records;
- the 95/96/92 arithmetic;
- detailed preliminary descriptions and cross-references.

## 5. Next steps

1. Recover the exact DOCX download URL from the source HTML or an authoritative mirror; do not guess a filename/path.
2. Transcribe all preliminary rows from the DOCX, including the 17 neglected records if present.
3. Compare the DOCX's preliminary entries with the final Index/Sites datasets by site identity and URL, not by invented TN3E codes.
4. Keep source counts and candidate identities separate until documentary evidence reconciles them.

This is a preliminary-source capture audit, not a current evaluation of any listed website.


## 6. Cross-check against later WTSP summary pages

A separate WTSP source provides an independent summary of the preliminary TN3E survey:

- The World WTSP project index repeats the counts as ◎ 5, ○ 18, □ 37, △ 15, and － 17, and states that 95 of the 186 search results were visited and used. This confirms that the intended △ total was 15 when the △－ candidate is included in the broader country-worthy group, but it does not identify the missing visible row.
- The archived October 2019 World Around-TRIZ Basic Index independently repeats TN3E counts ◎ 5, ○ 18, □ 37, △ 15, － 17.
- The preliminary page's detailed breakdown is internally consistent at the category-total level: 13 △ + 1 △－ are visible (14), while the heading says 14 △ plus 1 △－ (15). Thus one △ row is absent from the visible HTML table.
- The category totals 5 + 18 + 37 + 15 + 17 equal 92. This remains three below the stated 95 visited/used and four below the “top 96” statement. No source located so far explains the remaining three/four records.
- The later 2022 TN3E Index page says 95 ◎/○/□ sites are shown, but its rendered final Index has 63 code-labelled rows (6 ◎, 21 ○, 30 □, plus 6 deleted rows). These are different source stages and cannot be equated without a documentary crosswalk.

**Additional source references**
- World WTSP project index: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-index.html
- Archived October 2019 World Around-TRIZ Basic Index: https://www.ogjc.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-A8A-World%20Catalog-World-191020/A8A-World-AroundTRIZ-Basic-Index-191020.html
- Current TN3E Index: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Index-TN3E.html

The direct DOCX link is still unresolved. A direct download attempt against both the primary www host and the historical ogjc host failed in this session. This is a retrieval limitation, not evidence that the file is absent. No filename or URL has been guessed.

## 7. Revised next steps

1. Continue searching authoritative WTSP pages and archive/mirror copies for the exact DOCX attachment URL or a downloadable source bundle.
2. If the DOCX cannot be recovered, record the missing △ identity and the three/four count gap as unresolved; do not manufacture records.
3. Independently compare the preliminary candidate identities with the final 63 coded Index/Sites records using exact site identity and URL evidence.
4. Continue the TN3D source-pair capture in parallel only after preserving this TN3E count discrepancy as an open issue.
