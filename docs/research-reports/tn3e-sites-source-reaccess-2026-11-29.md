# TN3E Sites companion-source re-access

**Review timestamp:** 2026-11-29T04:09:00+02:00  
**Session:** TN3E-SITES-REACCESS-001  
**Repository:** `andzi/WTSP`, branch `main`  
**Source:** [Sites-TN3E.html](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-TN3E-Patent/Sites-TN3E.html)  
**Source author/editor:** Toru Nakagawa  
**Page version:** posted 19 Sep 2019; updated 31 Dec 2019, 2 May 2020 and 18 May 2022  
**Status:** Companion source successfully re-accessed and registered; all 63 code-labelled records now have structured metadata, but narrative capture remains non-verbatim and partial.

## 1. Why this source matters

The companion Sites page opens on the primary `www.osaka-gu.ac.jp` host and exposes 635 lines of rendered content. Its editor note says that the page basically corresponds to the Index page and that site introductions are extracted from site pages. It includes coded records with:
- historical site code and evaluation string;
- site name, URL, location and language;
- role classifications;
- site-search result counts;
- original descriptions and later editor notes;
- owner-contributed form material (notably TN3E-23, submitted by Bill Fowlkes, site owner).

The code-labelled records have now been inventoried in source order as TN3E-01 through TN3E-63: 63 rows, 63 unique codes, no gaps in the code sequence. All 13 codes in the existing targeted Index subset occur in this inventory. This is a code-presence inventory only; it does not yet transcribe or validate every row's metadata, and it does not prove that every record implied by the Index's 95/96/92 count statements is present.

## 2. Version relationship and limits

- Index-TN3E.html reports latest update 31 May 2022.
- Sites-TN3E.html reports latest update 18 May 2022.
- The Sites page says it basically corresponds to the Index page, but the two page versions are not date-identical.
- The Sites page navigation presents ◎, ○, □ and a combined “△ or － (Deleted from the World Catalogs)” section. This differs from the Index page's interim grade summary, which separately counts △ and △－.
- The page includes later evaluation-change notes (for example, composite grades and transitions such as □△←□ or △←□). Preserve the full raw evaluation strings and source chronology rather than flattening them to a single grade.
- TN3E-23 includes a distinct owner-contributed Site Description Form by Bill Fowlkes dated 28 Oct 2019. It must remain distinguishable from Toru Nakagawa's surrounding editorial text and from the Index row.
- The companion page's availability improves source coverage, but its full code sequence and the relationship between the 63-code range, the Index page's section totals and the 95/96/92 aggregate statements still require a row-by-row audit.

## 3. Repository action

Registered the source as:
- Manifest ID: `src-tn3e-sites-html-2022`
- Source-register entry: S64
- Source URL: the primary Sites-TN3E page linked above.

The 63-record structured Sites dataset is stored at `data/historical-records/tn3e/sites-tn3e.jsonl`; the separate code inventory remains at `data/research-notes/tn3e-sites-code-inventory.jsonl`. The metadata dataset validates as 63 rows, 63 unique sequential codes and 13/13 targeted Index codes present. 20 descriptions have been transcribed; 37 remain summary-only and 6 have no substantive description. All transcription remains subject to source verification. The 13-record TN3E Index subset remains unchanged.

## 4. Next steps

1. Inventory every code-labelled record on Sites-TN3E in source order, recording exact evaluation strings and source anchors.
2. Compare the code inventory against the Index-TN3E page and the existing 13-record targeted subset.
3. Identify which entries are cross-listed, downgraded, country-worthy or deleted; preserve the page-specific version and section context.
4. Capture Index and Sites components as separate historical datasets. Use the Sites page to support the Index reconstruction only where the source correspondence is explicit and differences are documented.
5. Keep the aggregate 95/96/92 discrepancy open until a source-backed reconciliation is possible.
6. Capture the TN3E-23 owner form as a separate attributed artifact/record if its complete structured fields can be transcribed without conflating them with the surrounding site narrative.

This is a source re-access report, not a completed TN3E Index or Sites import and not a current evaluation of any listed website.


## Structured metadata capture update (29 Nov 2026)

All 63 code-labelled Sites records now have structured metadata. The 13-row targeted Index subset comparison finds 10 exact field matches and three differences: TN3E-33 and TN3E-53 have trailing-slash URL variants; TN3E-54 differs only in capitalization of the (a1) role label. The two pages are separate versions (Sites 18 May; Index 31 May), so no source value is overwritten. Narrative capture is still partial: 57 non-verbatim summaries, 6 without substantive description; all raw_description fields remain null. See [metadata capture and Index comparison](tn3e-sites-metadata-capture-and-index-comparison-2026-11-29.md).
