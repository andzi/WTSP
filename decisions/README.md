# Project decisions and open questions

## Initial decisions (2026-11-29)

### D-001 — Original WTSP is the methodological foundation
Use Toru Nakagawa's WTSP as the primary historical reference for mission, catalog architecture, role taxonomy, evaluation symbols and site-description principles. Preserve attribution and distinguish this repository's work from the original project.

### D-002 — Two catalog pillars remain distinct
Maintain separate TRIZ (A) and Around-TRIZ (C) domains. Permit cross-classification only with explicit rationale.

### D-003 — Preserve historical evaluation grades
Retain ◎, ○, □, △ and － with original meanings. Do not treat them as objective numeric scores or replace them with popularity metrics.

### D-004 — Separate historical and current data
Historical WTSP entries and evaluations must remain distinguishable from new verification and new editorial assessments. Record verification dates and provenance.

### D-005 — Website is the primary catalog unit
The primary entity is a website/domain, not an isolated page, article, book or search result. Representative pages and deep links may be stored as supporting evidence.

### D-006 — Modern implementation may improve usability, not rewrite history
A database, structured data, search, filters and generated views may be adopted, but must preserve original classifications, source lineage and editorial meaning.

## Open questions

- What exact scope should the modern catalog cover: faithful reconstruction of the historical WTSP, a current continuation, or both as separate layers?
- Which original source files, site-description forms, index spreadsheets and manuscript catalogs should be imported first?
- Should the data store use normalized JSON/CSV files, a database, or a hybrid approach? Decide after examining volume, relationships, editing needs and deployment constraints.
- Which original code tables and subcategory schemes can be recovered in full and transcribed without ambiguity?
- How should new project assessments relate to original WTSP grades while remaining clearly distinct?
- What contribution and review process is appropriate if the project is not formally affiliated with the original WTSP volunteer organization?

New decisions should include date, rationale, consequences and status.


### D-007 — Preserve historical and current catalog layers separately (2026-11-29)

Maintain two linked but non-interchangeable layers:
- Historical source artifacts and source-faithful historical records.
- Current canonical website records with normalized, dated, evidence-backed information.

Deduplication must preserve every original source observation, site code, grade, description and source relationship. Historical values are never silently overwritten by current values. This is a foundational architecture decision, not a temporary import convenience.

Rationale: actual WTSP source materials include multiple country-team and survey-case observations, repeated sites across approaches, and separately maintained index/description files. A destructive one-row-per-domain import would erase source lineage and historical context.

Consequences:
- Introduce SourceArtifact, HistoricalSourceRecord and canonical Site as separate entities.
- Use explicit HistoricalLink relationships.
- Keep taxonomy assignments, descriptions and evaluations versioned.
- Delay database-engine selection until corpus inventory and import scale are measured.
