# Malaysia Sites-MY — source-faithful form extraction

**Extraction date:** 29 November 2026
**Capture timestamp (Vilnius):** 2026-11-29T10:53:56+02:00
**Source artifact:** `src-my-sites-html-2020`
**Archived source:** `data/source-captures/unarchived-html/20261129T035758Z/MY/src-my-sites-html-2020/Sites-MY.html`

## Results

- Existing form records enriched: **5/5**
- Source anchors: **5** (MY-01, MY-02, MY-05, MY-06, MY-07)
- Missing existing codes: **none**
- Source codes without existing records: **none**
- Duplicate anchors: **none**
- Original form tables preserved: **1**
- Table rows preserved: **14**

## Per-record extraction

| Code | Paragraphs | Form tables | Table rows | Source HTML chars |
|---|---:|---:|---:|---:|
| MY-01 | 45 | 1 | 14 | 6883 |
| MY-02 | 1 | 0 | 0 | 614 |
| MY-05 | 1 | 0 | 0 | 505 |
| MY-06 | 1 | 0 | 0 | 493 |
| MY-07 | 2 | 0 | 0 | 567 |

## Preservation rules

- Original description text and HTML are stored separately from the pre-existing manual summaries.
- The complete source block for each site is retained, together with original paragraph HTML, table HTML, table rows and source-line links.
- The extraction boundary follows the site's balanced main `blockquote`. This excludes global page-navigation/footer tables after the MY-07 description; MY-01's actual Site Description Form table is preserved.
- Existing historical record IDs, original codes and source ordering are unchanged.
- The Malaysia Index has 18 entries, but only five source-present site descriptions. The 13 △ entries remain Index-only; no form or narrative is fabricated.

## Output files

- `data/historical-records/my/sites-my.jsonl`
- `data/historical-records/my/sites-my-html-enrichment-manifest.json`
- `data/historical-records/my/sites-my-html-enrichment-report.md`
- Reproducible extractor: `scripts/enrich_my_sites_raw_html.py`
