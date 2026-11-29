# X1BZ and X2TL SIG source-pair import — 29 November 2026

**Original project attribution:** World TRIZ & Around-TRIZ Sites Project initiated and led by Toru Nakagawa.  
**Repository status:** independent continuation; not an officially endorsed WTSP publication.  
**Capture date:** 2026-11-29.

## 1. Scope and source discovery

The official [World Source Documents register](https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-SourceDocuments.html) lists two SIG contributions:
- **X1BZ** — Business Oriented, contributed by Carol Augustin.
- **X2TL** — Tools, contributed by Bill Fowlkes.

The original pages identify Toru Nakagawa as WTSP editor/compiler. Their purpose is to supplement the World catalog with field-specific contributions. The source register groups SIG contributions as mostly Around-TRIZ.

All six source pages (two source pages, two Index pages and two Sites pages) were already captured as original HTTP response bodies in the WTSP mirror batches. Their exact paths, response metadata, byte counts and SHA-256 values are now represented by six new records in `data/source-artifacts.jsonl` and six source-register entries S79–S84.

## 2. Captured source artifacts

| Artifact | Historical content | HTTP bytes | SHA-256 | Raw archive |
|---|---|---:|---|---|
| X1BZ source data | 2 contributed site rows | 20,792 | `850b19818f7089c1bebf88653c2d1b6c22c8955e73276f3792bcfceb358fbd0b` | [Original response](../../data/source-captures/full-mirror-batches/20261129T120935413324Z/resources/www.osaka-gu.ac.jp/25c94e0f988a-eWTSP-News2020-X1BZ-BusinessOriented-200312.html) |
| X1BZ Index | 2 Index rows | 22,723 | `2c589ccabcbeec3f678c1704ffbce86dcac331ac9c5ac2ae7f5195992e3a4415` | [Original response](../../data/source-captures/full-mirror-batches/20261129T124255706752Z/resources/www.osaka-gu.ac.jp/fd760ca6b7d1-Index-X1BZ.html) |
| X1BZ Sites | 2 site anchors | 26,065 | `cfc8225c7fd0f01e232361592be17f9bc1cca24a8b0c239fec470746572c810c` | [Original response](../../data/source-captures/full-mirror-batches/20261129T123250044074Z/resources/www.osaka-gu.ac.jp/213e923059e6-Sites-X1BZ.html) |
| X2TL source data | 14 contributed observations | 30,909 | `130557ade44c179a88b17041d4284bbd28227c651a93d73fb319bde25b1d56b8` | [Original response](../../data/source-captures/full-mirror-batches/20261129T120935413324Z/resources/www.osaka-gu.ac.jp/cdea2836b5f4-eWTSP-News2020-X2TL-Fowlkes-200523.html) |
| X2TL Index | 7 selected new entries | 28,112 | `ff78422a3fa107d2c110039138ac8f6985593c1b745f1c0081ebac406ff6d67a` | [Original response](../../data/source-captures/full-mirror-batches/20261129T121233131479Z/resources/www.osaka-gu.ac.jp/2d291661b0e0-Index-X2TL.html) |
| X2TL Sites | 7 site anchors | 26,830 | `0b154bfa2d0fb289107a95e1d4474872000688f06e7ed4aa2241b995ebded2b2` | [Original response](../../data/source-captures/full-mirror-batches/20261129T121233131479Z/resources/www.osaka-gu.ac.jp/806061a8d119-Sites-X2TL.html) |

## 3. Historical record datasets

| Case | Dataset | Rows | Meaning |
|---|---|---:|---|
| X1BZ | [source-x1bz.jsonl](../../data/historical-records/x1bz/source-x1bz.jsonl) | 2 | Original SIG contribution |
| X1BZ | [index-x1bz.jsonl](../../data/historical-records/x1bz/index-x1bz.jsonl) | 2 | Separate Index observations |
| X1BZ | [sites-x1bz.jsonl](../../data/historical-records/x1bz/sites-x1bz.jsonl) | 2 | Separate Sites descriptions/forms |
| X2TL | [source-x2tl.jsonl](../../data/historical-records/x2tl/source-x2tl.jsonl) | 14 | All contributed observations, including cross-references and excluded entries |
| X2TL | [index-x2tl.jsonl](../../data/historical-records/x2tl/index-x2tl.jsonl) | 7 | New entries selected for the X2TL Index |
| X2TL | [sites-x2tl.jsonl](../../data/historical-records/x2tl/sites-x2tl.jsonl) | 7 | Matching Sites anchors |

## 4. Important source distinctions

### X1BZ — Business-oriented SIG

- The source page has two entries: X1BZ-01 eduCBA (○) and X1BZ-02 WallStreetMojo (□).
- The Index says evaluations are tentative.
- Index and Sites are preserved independently. For X1BZ-01, the Index has no role value while the Sites page gives a detailed training-organization role.
- The raw HTML includes extra empty hyperlink anchors to unrelated domains; these are preserved in raw row HTML and are not treated as site-domain URLs.
- The Sites page has unusual anchor IDs: X1BZ-01 uses `TN3D-`; X1BZ-02 uses `TN3D-64`. These are preserved, not silently corrected.
- X1BZ is mapped to C as an Around-TRIZ business-oriented extension based on the official register's grouping of SIG contributions as mostly Around-TRIZ. This is a project mapping; the original X1BZ page itself does not print an A/C label.

### X2TL — Tools SIG

The source contribution contains 14 observations:
- Seven selected new entries: X2TL-01, -02, -06, -09, -11, -12 and -14.
- Five observations explicitly linked to existing WTSP codes: X2TL-03 → TN2A-03; X2TL-04 → RUL-12; X2TL-05 → TN3B-12; X2TL-07 → TN3A2-06; X2TL-13 → TN3D-43.
- Two observations evaluated `∆－` (X2TL-08 and X2TL-10), with the source note stating they appear unrelated to TRIZ despite the name.

The seven new entries are the only ones in Index-X2TL and Sites-X2TL. The Index page explicitly says they were not yet included in the World WTSP Catalogs as of 23 May 2020. All five cross-reference targets (TN2A-03, RUL-12, TN3B-12, TN3A2-06 and TN3D-43) were checked against their corresponding imported Index datasets and are present. Do not treat this SIG Index as proof of inclusion in the published World A/C indexes.

The source category column distinguishes `TRIZ` from `Around TRIZ`. This is preserved verbatim and mapped row-by-row to A or C for the repository's two-domain architecture. The artifact as a whole is therefore marked A_and_C.

The Sites-X2TL editor note says the page is prepared only in structure and that role descriptions and introductions still need enhancement. The current import preserves the limited text visible on the page; it does not invent the missing introductions.

## 5. Provenance and fidelity

- Original response bodies remain unchanged in the raw archive paths above.
- Historical source, Index and Sites records are separate.
- Original site codes, evaluation notation, names, URL strings, location/language values, source notes, contributor/date strings and raw row/anchor HTML are retained.
- Cross-catalog references are recorded as relationships/related codes, not identity merges.
- No current homepage availability or editorial quality evaluation is implied.

## 6. Next steps

1. Reconcile RUL-12 against the missing RUL country/team source pair; the X2TL cross-reference is not a substitute for that pair.
2. Add the nine X1BZ/X2TL new-site URL occurrences to the site-homepage capture queue after the currently running queue has reached a durable checkpoint.
3. Continue recovering CN and other source artifacts identified in the original source-document register.
