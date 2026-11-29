# Taiwan TRIZ Sites — Stage 3a source capture and quality report

**Capture timestamp:** 2026-11-29T02:56:20+02:00  
**Source contributors:** Ming-Hung Sung, Youn-Jan Lin, Toru Nakagawa  
**Page posted:** 16 July 2023  
**Latest update:** 30 January 2024  
**Source URL:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-Outputs/eWTSP-D-Asia/eWTSP-Output-D-tw-Taiwan-230716.html  
**Status:** 33 visible Index rows and 11 Site Description forms captured. The source index elsewhere claims 12 World Catalog sites; the visible Stage 3a page has 11.

## 1. Preparation history

- 12 Jun 2021: Nakagawa's Internet survey detected 47 Taiwan sites.
- 18 Dec 2022: Nakagawa's preliminary draft covered only the top three sites.
- 26 Mar 2023: Sung submitted a preliminary manuscript of nine sites in WTSP Standard Form.
- 10 Apr 2023: Sung prepared an index of those nine sites (◎1, ○5, □3).
- 30 Apr 2023: Sung prepared a 47-site summary index (◎1, ○1, □4, △26, －15).
- 8 Jul 2023: Sung completed Standard Forms for the top seven sites (◎2, ○0, □5).
- 16 Jul 2023: Nakagawa combined the preliminary draft, 47-site summary and seven descriptions; page posted as Stage 2b.
- 27 Jul, 27 Oct and 26 Dec 2023: subsequent updates, including change of country editor and re-evaluation of 25 △ sites.
- 30 Dec 2023: Youn-Jan Lin contributed descriptions for four sites; Nakagawa incorporated them on 30 Jan 2024 and marked the page Stage 3a.

## 2. Captured records

- `data/historical-records/tw/index-tw.jsonl`: 33 visible rows — 11 in the World Catalog group and 22 in the Country Catalog △ group.
- `data/historical-records/tw/sites-tw.jsonl`: 11 Site Description forms — the seven initial descriptions plus four contributed by Lin.
- Index codes are TW-01–TW-08, TW-10, TW-15, TW-48 and TW-09, TW-11–TW-14, TW-16–TW-32. No missing code was invented.
- The 22 △ entries have only the fields exposed by the △ table; location, language and roles are not filled from assumptions.

## 3. Count discrepancies

The public sources do not agree on the final Stage 3a count:

| Source statement | World Catalog group | Country △ group | Total |
|---|---:|---:|---:|
| July 2023 editor note on the Stage 2b page | 7 | 25 | 32 |
| [LinkedIn Stage 3a announcement (4 Feb 2024)](https://www.linkedin.com/pulse/taiwan-part-world-wtsp-catalogs-triz-sites-manuscript-toru-nakagawa-bo8sc) | 11 | 19 | 30 |
| Visible Stage 3a Index table (this capture) | 11 | 22 | 33 |
| Unfinished-manuscript index (2024) | 12 | 22 | 34 |

The visible Stage 3a Index table contains 11 World Catalog entries (TW-01–07, TW-08, TW-10, TW-15, TW-48) and 22 △ entries (TW-09, TW-11–14, TW-16–32). The LinkedIn announcement's 11/19 statement and the unfinished index's 12/22 statement differ from the actual rendered table. No count is chosen as canonical.

## 4. Source-specific anomalies preserved

1. **TW-02 evaluation:** Index table and Site Description form have different evaluation histories; both strings are stored separately.
2. **TW-04 description:** its single-line description repeats the SSI (TW-03) description, an apparent copy/paste issue.
3. **TW-03 text:** its long description includes text associated with IJoSI (TW-02); an editor note explains SSI's relationship to I-SIM and IJoSI.
4. **TW-05 count:** source reports 1518/1,354,848 theses/dissertations returned for a TRIZ search; preserved as written, not normalized.
5. **TW-06 URLs:** Index uses an English URL; the Site Description Form lists separate Chinese and English URLs.
6. **TW-08/TW-10/TW-15:** these three repositories were re-evaluated from △ to □△ on 20 Dec 2023.
7. **TW-48 code:** Index row and Site Description section heading use TW-48, but the form body prints TW-15. The dataset uses TW-48 as the source index identity and stores the form's printed TW-15 separately.
8. **△ availability notes:** five sites are marked unable to connect on 20 Dec 2023. These are historical editor observations, not current availability checks.

## 5. Fidelity

Index metadata is transcribed. Site Description prose is summarized in concise, explicitly non-verbatim form; `raw_description` remains null. The 22 △ entries have no Site Description forms in this source. No current-site verification or new editorial grade was performed.

## 6. Next steps

1. Reconcile the 11/19, 11/22 and 12/22 count statements with any later Taiwan World Catalog integration files.
2. Compare the Stage 3a index with the final A World Catalog index to identify which Taiwan records were actually integrated.
3. Preserve TW-48/TW-15 form-code mismatch and TW-02 evaluation-history differences through any crosswalk.
4. Verify current operation and content of sites in a separate pass; do not treat 2023 'unable to connect' notes as current status.

## 7. Check against the published World TRIZ Catalog components

The Taiwan Stage 3a manuscript was checked against the accessible published World TRIZ components:

- **A1 Top Index:** latest update 22 Aug 2021; 23 ◎ sites. No TW- code appears in the rendered page.
- **A2 Basic Index:** latest update 1 Dec 2020; 23 ◎ and 39 ○ sites. No TW- code appears.
- **A2P Basic Print Catalog:** latest update 22 Aug 2021; it contains the same ◎/○ scope. No TW- code appears.
- **A3 Extended Index (□):** the A parent page explicitly marks A3 and A3P as under construction.
- **World Catalogs Top Page:** its current-active-version note says latest update 17 Aug 2022, while its footer says last updated 2 Apr 2023.

This supports the conclusion that **the Taiwan Stage 3a manuscript is not evidenced as integrated into the published A1/A2/A2P World Catalog components inspected**. It does not prove that no unpublished or later integration file exists. The □-level integration path is particularly unresolved because A3 is marked under construction. Machine-readable observations are in `data/research-notes/tw-stage3a-world-integration-check.jsonl`.


The four count claims are also stored as source-specific records in `data/research-notes/tw-stage3a-count-reconciliation.jsonl`. The LinkedIn article is registered as source S53; its statement is retained separately from the visible Index rows and the unfinished-manuscript index.
