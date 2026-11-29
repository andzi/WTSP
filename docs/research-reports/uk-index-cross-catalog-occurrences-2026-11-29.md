# UK Index-UK external catalog-code rows — cross-reference capture

**Capture timestamp:** 2026-11-29T03:07:25+02:00  
**Source:** Index-UK.html, Toru Nakagawa, posted 2 Mar 2022, updated 16 Dec 2022.

## 1. Capture

- 50 external-code row occurrences captured in `data/relationships/uk-index-cross-catalog-occurrences-2022.jsonl`.
- 9 rows appear under TRIZ Sites in UK; 41 under Around-TRIZ Sites in UK.
- The records preserve the external catalog code, evaluation string, site name, URL, location, language, roles, cross-reference notes and site-search count string.
- Repeated occurrences are retained. TN2F-29 appears in both TRIZ and Around-TRIZ; this is two source occurrences, not two canonical sites.

## 2. Why these are relationships, not new site records

These rows use codes already assigned by other WTSP survey/country cases (TN2A, TN2F, TN3A, TN3B, TN3C, TN3D and TN3E). The UK Index lists them because the source identifies them with UK location or UK-relevant presence. Creating new UK site identities would duplicate the source records and erase their original provenance. Each row is therefore stored as an occurrence/cross-reference, with identity resolution explicitly left open.

Some rows explicitly link to local UK codes (TN2A-04 ↔ UK-01; TN2A-09 ↔ UK-02; TN2A-33 ↔ UK-19) or other catalog codes (e.g. TN2A-17/TN3D-16, TN3D-16/TN3C-22, TN3D-43/TN3A-04/TN3B-34, TN2A-35/TN3B-75/TN3C-101). These links are preserved as notes/related codes, not automatically treated as identity proofs.

## 3. Validation

- 50 unique relationship IDs; 9 TRIZ occurrences and 41 Around-TRIZ occurrences.
- 50 external code occurrences; one code (TN2F-29) appears twice, once in each component.
- Original source row order within each component is preserved.
- Search counts remain strings to preserve commas and the `########` value.
- Dedicated schema: `schemas/cross-catalog-occurrence.schema.json`.
- No canonical site record is created or merged by this dataset.

## 4. Next steps

1. Resolve each external code to its historical source record where available in the repository; record unresolved codes without inventing target records.
2. Verify whether the same code in multiple source components represents the same site, a source categorization duplication, or a historical editorial convention.
3. Review cross-reference links and aliases only after inspecting both source records and current websites.

## 5. Resolution against captured records

A separate exact-code resolution pass matched 49 of the 50 occurrences to 48 unique captured historical records. The only remaining unresolved occurrence is TN3A-04 as an exact coded target. A preliminary no-code TN3A MindTools row is captured and linked as a candidate by exact name and URL; the original coded record remains unavailable. TN3A2-14 is now captured as a targeted record, although the full TN3A2 index is not imported. TN2F-29 appears twice in the UK index but maps to the same TN2F historical record. See [the resolution report](uk-index-cross-catalog-resolution-2026-11-29.md) and `data/relationships/uk-index-cross-catalog-resolution-2022.jsonl`.
