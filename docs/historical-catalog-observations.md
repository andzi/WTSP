# Observations from original WTSP catalog indexes

## 1. Scope of this inspection

This is a first structural review of representative historical catalog pages, not a complete audit of every entry.

| Source | Historical content | What it demonstrates |
|---|---|---|
| A1 — World TRIZ Sites Top Index | 23 ◎ entries in the page's table of contents | Compact top-tier TRIZ catalog, role-first ordering, direct links to descriptions |
| A2 — World TRIZ Sites Basic Index | Core A-family index; ◎, ○ and provisional □ references | Expanded TRIZ index and the central A-family listing |
| C3 — World Around-TRIZ Sites Extended Index | 244 □ entries in its table of contents; updated 17 Aug 2022 | Broad Around-TRIZ scope and a large, role-grouped extended index |

Sources:
- A1: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-A1-TRIZTop-Index.html
- A2: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-A2-TRIZBasic-Index.html
- C3: https://www.osaka-gu.ac.jp/php/nakagawa/TRIZ/eTRIZ/eWTSP/eWTSP-WorldCatalog/eWTSP-World%20Catalog-World/World-C3-AroundTRIZExtended-Index.html

## 2. Record structure observed in the actual indexes

The A1 and C3 index tables visibly use these columns:
- Site code.
- Evaluation.
- Site name.
- Site URL / domain.
- Location.
- Language.
- Roles.
- Description (in some tables, split into description subcolumns).
- Note.

The indexes group records by main role and often sub-group them by role subcategory. Within groups, site evaluation and source ordering affect placement.

Site codes such as JP-01, RUL-01, TN2A-04, TN3B-36 and TN3E-52 encode the source team or survey case plus a local sequence. They are not globally sequential IDs and should not be treated as durable modern entity IDs.

## 3. Source-case lineage and duplicate observations

The original records preserve source codes from country teams and survey cases. Examples include:
- A1 notes that the TRIZ Home Page in Japan appears also in TN2A-05.
- A1 notes that MATRIZ appears in TN2F-01 and TN2A-01.
- C3 uses notes such as “Including: TN3B-64” and “Including TN3D-93” to signal overlap or consolidation.
- C3's parent page explicitly warns that duplicates occur among survey cases.

**Implication:** a modern catalog must not discard source codes during deduplication. Use a canonical Site entity with one or more historical source observations / aliases. Keep the original survey-case record, grade and description as separately traceable evidence.

## 4. Evaluation values in the wild

Actual index rows can show:
- Single grades (◎, ○, □, △).
- Combined or transitional values such as □△.
- Arrow-like historical notation such as □△←□.
- Notes explaining prior grades or related records.

Do not assume every string in the evaluation cell is one of the five canonical marks. Preserve the raw string exactly, parse it into a structured representation only where its meaning is understood, and flag ambiguous combinations for manual review. A historical grade change should be represented as an event or version, not overwritten.

## 5. Real-world data quality issues visible in the historical pages

The sample pages contain irregularities that a reconstruction must expect:
- Blank or sparse descriptions.
- Missing or incomplete owner/contact notes.
- Different country representations (country names, short codes, region/global labels).
- Language values with inconsistent capitalization and abbreviations.
- Mixed domain and deep-page URLs.
- At least one visibly malformed URL string in C3.
- Spelling and typographical errors in site names, role labels and descriptions.
- Legacy role codes and labels that may not match the latest taxonomy version.
- Duplicated organizations or websites represented in multiple survey cases.
- Some sites have a description reference while others have only an index row.

These are characteristics of the source data, not reasons to silently “clean” or delete historical content.

## 6. Recommended preservation and normalization approach

For each imported row, retain at least:

### Immutable historical layer
- Original catalog family (A or C).
- Original catalog/index identifier (A1, A2, C1, C2, C3, etc.).
- Original site code exactly as printed.
- Original evaluation string exactly as printed.
- Original site name, URL, location, language, role codes, description and notes.
- Original source page URL and historical publication/update date.
- Any linked site-description file and its original identifier.
- Original row order / section heading.

### Normalized working layer
- Stable internal site ID.
- Canonical domain and normalized URL, with redirects and variants recorded.
- Normalized name, country, language and taxonomy mappings.
- Parsed role assignments with taxonomy version.
- Parsed evaluation plus raw historical string.
- Duplicate/same-as relationships.
- Current verification status and date.
- Separate current description and editorial evaluation.

### Review flags
- URL malformed or unreachable.
- Potential duplicate.
- Unrecognized legacy code.
- Evaluation string not parsed confidently.
- Missing field.
- Source text likely truncated or incomplete.
- Current website identity uncertain.

Never replace the historical layer with normalized values. A correction should be additive and traceable.

## 7. A and C should remain distinct, but records may cross-reference

A is the direct TRIZ site catalog. C is much broader: the C3 index includes organizations, universities, public bodies, software providers, publishers, knowledge-sharing sites and other resources relevant to creative problem solving. The C parent page says Around-TRIZ is intended broadly, close to “creative problem-solving methodologies in general”.

This broad scope is intentional in the source. It should not be narrowed automatically to sites that explicitly use the word “TRIZ”. A site may be relevant to both A and C, but membership in each catalog should be explicit and independently justified.

## 8. Next audit tasks

1. Capture the full index tables and all linked description pages, preserving original codes and links.
2. Determine how many unique source rows exist across A and C, separately from unique websites.
3. Build a source-code crosswalk before deduplication.
4. Identify missing linked descriptions and broken links.
5. Compare historical role codes with the taxonomy version updated 29 August 2023.
6. Inspect actual downloadable print catalogs and source spreadsheets, if available.
7. Only then finalize the normalized schema and import pipeline.

## 9. Source status

The pages inspected are historical publications. A1's page reports its latest update as 22 August 2021; A2 reports 1 December 2020; C3 reports 17 August 2022. These dates describe the source pages, not current website verification dates for their listed entries.
