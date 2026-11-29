# TN3A final Index/Sites import — 29 November 2026

**Catalog domain:** C — World Around-TRIZ Sites  
**Surveyor/catalog editor:** Toru Nakagawa  
**Original Index/Sites publication:** 28 July 2019  
**Status:** final historical pair recovered, transcribed and code-reconciled; current site availability not assessed.

## 1. Captured original source pages

- [Index-TN3A.html](../../data/source-captures/full-mirror-batches/20261129T120917831392Z/resources/www.osaka-gu.ac.jp/a34046314c68-Index-TN3A.html) — 44,787 bytes; SHA-256 `d4a2f65f0b842f7c4685deb134a0eb5aa07905055f054cca229672099a68de0f`.
- [Sites-TN3A.html](../../data/source-captures/full-mirror-batches/20261129T120917831392Z/resources/www.osaka-gu.ac.jp/c50210f2683b-Sites-TN3A.html) — 31,448 bytes; SHA-256 `6c22ed3e311978ed5862f8e83eda22ef80577572daf6e2412d0c1e75894a5c16`.

Both original response bodies are separately registered in `data/source-artifacts.jsonl` and `sources/source-register.md` as S94–S95.

## 2. Pair reconciliation

| Source | Rows/anchors | Codes |
|---|---:|---|
| Index-TN3A | 20 | TN3A-01 through TN3A-20 |
| Sites-TN3A | 20 | TN3A-01 through TN3A-20 |
| Exact code match | 20/20 | No Index-only or Sites-only code |

Datasets:
- [index-tn3a.jsonl](index-tn3a.jsonl)
- [sites-tn3a.jsonl](sites-tn3a.jsonl)

The earlier statement that no final TN3A Index/Sites pair had been identified was wrong. The final pair was present in the archived WTSP source corpus; it had not yet been imported into the historical-record datasets. The preliminary May 2019 survey/DOCX and the July 2019 final catalog pair are separate historical versions and remain separate.

## 3. Index editor note and count discrepancy

The Index editor note describes the preliminary search (keyword Creat* Think* Method*, English-language sites worldwide) as follows:
- 117 sites listed in the preliminary search;
- 1 ◎, 4 ○, 15 □, 3 △, 45 － after visiting/checking pages;
- 40 quick-evaluated － entries not shown;
- the World WTSP Catalog includes ◎/○/□.

The arithmetic 68 evaluated entries (1+4+15+3+45) plus 40 quick-evaluated entries equals 108, leaving a **9-site discrepancy** against the stated 117. The previously extracted preliminary DOCX contains 68 candidate headings, consistent with the evaluated subtotal, but it does not resolve the nine missing entries. No records have been fabricated to close the gap.

The 20 visible Index rows contain the following exact grade strings:

| Exact source grade string | Rows |
|---|---:|
| ◎L | 1 |
| ○L | 2 |
| ○ | 1 |
| 〇□ | 1 |
| □ | 8 |
| □？ | 5 |
| □? | 1 |
| □△ | 1 |
| **Total** | **20** |

Composite, uncertain and alternate-circle glyphs are preserved verbatim. They are not collapsed into a single normalized grade.

## 4. Preliminary MindTools linkage resolved

The preliminary May 2019 survey contains a no-code MindTools row (Important section, third row) with evaluation ○ and URL `https://www.mindtools.com/`. The final Index now recovered assigns:
- **TN3A-04 — MindTools**
- Index evaluation: ○
- hyperlink target: `https://www.mindtools.com`
- Index note: “See TN3D-43”.

The site name and hyperlink target match the preliminary observation. The former candidate linkage is therefore confirmed as a historical relationship to the final TN3A-04 record. The original preliminary row remains unchanged and separately stored; no synthetic code was added to it.

Machine-readable confirmation:
- [Confirmed relationship record](../../data/relationships/tn3a-preliminary-mindtools-to-tn3a-04-confirmed.jsonl)
- Historical preliminary record: [preliminary-cross-reference-records.jsonl](preliminary-cross-reference-records.jsonl)
- Original candidate-stage report retained with a dated correction: [TN3A preliminary MindTools report](../../../docs/research-reports/tn3a-preliminary-mindtools-candidate-2026-11-29.md)

The Index also explicitly cross-references TN3A-01 → TN3D-08, TN3A-02 → TN3D-10, TN3A-03 → TN3B-05, TN3A-04 → TN3D-43 and TN3A-05 → TN3B-19. These source references are retained without assuming all are identity merges.

## 5. Boundaries

- The final pair is a historical catalog transcription, not a current website availability check.
- The preliminary 117/68/40/9 count discrepancy remains unresolved.
- The exact source grade strings, source row order, raw row HTML, raw anchor HTML and source descriptions are preserved.
- Any new editorial evaluation or canonical-site identity resolution must be a separate, dated layer.
