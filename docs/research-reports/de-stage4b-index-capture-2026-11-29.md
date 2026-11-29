# Germany TRIZ and Around-TRIZ Sites — Stage 4b manuscript index capture

**Capture timestamp:** 2026-11-29T03:02:15+02:00  
**Author/editor:** Toru Nakagawa  
**Source manuscript date:** 13 Dec 2022  
**Posted:** 16 Dec 2022  
**Updated:** 29 Dec 2022  
**Source URL:** https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-WorldCatalog-A-de/eWTSP-Output-A-de-Germany-221213.html  
**Status:** 52 Index rows captured across Germany TRIZ, Germany Around-TRIZ and out-of-Germany categories. The source page also contains extensive site descriptions, not transcribed in this index-only pass.

## 1. Captured index scope

| Component | Records | Codes |
|---|---:|---|
| TRIZ Sites in Germany | 19 | DE-01–DE-19 |
| Around-TRIZ Sites in Germany | 17 | DE-20–DE-36 |
| Sites outside Germany found in the survey | 16 | DEx-01–DEx-16 |
| **Total** | **52** | **DE-01–DE-36 and DEx-01–DEx-16** |

The DEx group is explicitly separated by Nakagawa because the websites were detected under the Germany search condition but are located elsewhere; they should be included in their own country catalogs.

## 2. Source-specific methodological notes

- The manuscript is a special case: Nakagawa built the country catalog as a surveyor outside Germany to provide an example of a country catalog for an active TRIZ country.
- It uses fourth-round internet survey results, followed by visits to individual websites, role assignment, five-grade evaluation and separate TRIZ/Around-TRIZ categorization.
- The editor explicitly says some sites were missing from the survey and were inserted manually, including Modern TRIZ Academy (DE-03), TRIZ Consulting Group (DE-12) and VDI Group (DE-29). TOM SPIKE was noted as missing and not yet included.
- More than ten sites were found outside Germany and assigned DEx codes; these are not Germany-based sites.
- Fourteen △/－ or － sites are listed in a separate neglected-sites table at the bottom of the source page. They are captured separately in `data/historical-records/de/neglected-sites-2022.jsonl`, not included in the 52-row main index dataset.
- The editor says duplicate checking for sites imported from other WTSP survey cases had not yet been completed on 15 Dec 2022. Preserve this caveat.

## 3. Evaluation and source fidelity

All evaluation strings are preserved exactly as rendered, including suffixes such as T, A and L. The original WTSP grade symbols remain visible as the leading symbol; suffix meanings are not inferred here. Site names, URLs, locations, languages and role codes are transcribed. Where the source table leaves a role field blank (e.g. DE-11), an empty array is used rather than inventing a role.

The page contains site-description text for many records, but this pass captures the Index rows only. No long description prose has been copied. The source artifact points to the original page for those descriptions. A separate Sites/description capture should be made if required, using short source-attributed summaries and preserving the editor's notes without bulk-reproducing the text.

## 4. Important caveats

1. **Duplicate checking incomplete:** the editor explicitly marks task (6) as not yet done on 15 Dec 2022.
2. **Out-of-country sites:** DEx entries should not be merged into Germany site entities; their country assignment is separately stated.
3. **Manual additions:** DE-03, DE-12 and DE-29 were manually inserted because the survey missed them; preserve that provenance.
4. **Neglected sites:** a separate bottom-of-page table is excluded from the 52 main index rows and should be captured separately if needed.
5. **Current status:** this is a historical 2022 source; no website was checked for present-day operation.

## 5. Next steps

1. Capture the separate neglected-sites table with its original evaluations and reasons for omission.
2. Compare the 52-row Germany source set with the A1/A2/A3 World Catalog components and cross-reference existing TN2A/TN2F/TN3 records.
3. Capture concise summaries of site descriptions only where useful, without replacing the historical source text.
4. Preserve DEx records as out-of-Germany source observations and resolve their home-country catalog relationships separately.