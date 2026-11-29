# Malaysia and Taiwan Index/Sites subset reconciliation

**Review date:** 2026-11-29  
**Scope:** Compare captured Index and Sites records by exact source code and inspect the corresponding source-page count statements.

## 1. Malaysia (MY)

### Captured structure

- Index-MY: 18 records — one ◎, four □ and 13 △.
- Sites-MY: five visible records — MY-01, MY-02, MY-05, MY-06 and MY-07.
- All five Sites codes exist in the 18-row Index.
- The five Sites records correspond to the one ◎ and four □ records. The 13 △ records are Country-worthy entries and do not have Sites description forms in the captured page.

### Remaining discrepancy

The Sites-MY editor note says six ◎○□ sites are shown, but only five records render. This is a one-record discrepancy in the source page note. It is not a 13-record missing-Sites gap. The separate MY-01 full Site Introduction is captured as another source artifact; its linked Annual Report PDF has not been archived.

## 2. Taiwan (TW)

### Captured structure

- Stage 3a Index: 33 visible rows — 11 World Catalog entries and 22 △ Country Catalog entries.
- Site Description forms: 11 records — TW-01, TW-02, TW-03, TW-04, TW-05, TW-06, TW-07, TW-08, TW-10, TW-15 and TW-48.
- All 11 form codes match Index codes. The 22 △ entries do not have Site Description forms in this Stage 3a page; this is consistent with the distinction between World and Country Catalog groups, not a 22-row capture failure.
- The 11 non-verbatim editorial description/note summaries are now stored separately in `data/research-notes/tw-site-description-summaries.jsonl` (168 words total). Historical raw records no longer contain editorial summary fields.

### Source-version discrepancies retained

- The visible Stage 3a manuscript reports 11 World Catalog + 22 △ = 33 rows.
- An unfinished-manuscript Index source reports 12 + 22.
- A LinkedIn announcement reports 11 World Catalog sites (2 ◎, 3 ○, 6 □) and 19 △.
- These are distinct source observations and must not be silently harmonized.
- The TW-48 Site Description form body prints TW-15, while the Index row is TW-48. The captured record retains `original_site_code: TW-48` and `form_site_code_as_printed: TW-15`; no code reassignment is made.

## 3. Conclusion

The MY and TW Index/Sites row-count differences are primarily explained by the Sites pages containing description forms for World Catalog-worthy entries rather than every Index row. The remaining issues are specific source discrepancies: MY's six-versus-five editor note; TW's 11+22 versus 12+22 versus 11+19 count claims; and the TW-48/TW-15 printed-code mismatch.

No records were fabricated, merged or re-coded in this reconciliation.
