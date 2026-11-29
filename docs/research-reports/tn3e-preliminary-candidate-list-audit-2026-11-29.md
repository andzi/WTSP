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
