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


### D-008 — Mandatory project activity logging and versioning (2026-11-29T01:49:01+02:00)

**Status:** Accepted.

**Decision:** Every substantive project session must maintain a dated activity log, a decision register and Git version history. Logs use ISO 8601 timestamps with explicit timezone offsets. Session closeout includes commit SHA recording and fetch-back verification.

**Context:** Work spans multiple sessions and includes research, source extraction, data modeling, repository changes and unresolved tasks. Chat-only progress makes it difficult to distinguish intended work from completed work and to resume accurately.

**Rationale:** A reproducible research catalog needs an auditable record of what was done, when, why, using which source versions, and with what result.

**Consequences:**
- Add `logs/YYYY-MM-DD.md` activity records.
- Keep `decisions/README.md` as the decision register with stable IDs.
- Use Git commit history as authoritative file-version history.
- Record source publication dates separately from capture, verification and commit timestamps.
- At each substantial session closeout, commit and verify the log and decision updates.
- For cross-session handoff, read the latest log and decision register before proceeding.


### D-009 — Preserve each source index row as an artifact-specific historical record (2026-11-29T01:52:18+02:00)

**Status:** Accepted.

**Decision:** Import each row from a historical WTSP index as a separate HistoricalSourceRecord linked to the exact source artifact. Preserve the source section (A/C), original row order, site code, raw field values, historical evaluation, description-availability notation and cross-references. Represent blank source cells as null. Keep the paired site-description file as a separate artifact and separate set of historical records.

**Context:** The Japan index contains 26 rows across A and C, and the companion Sites file contains separate descriptions/forms. The index includes source-ordering, blank search-count cells, varying description flags, close-introduction references and cross-case notes.

**Rationale:** One artifact-specific record per source row protects historical evidence and makes later comparison with other teams/cases reproducible. Premature normalization would erase source wording, ordering and inconsistencies.

**Consequences:**
- Retain source row order and section in historical records.
- Preserve original spellings and historical classification/evaluation strings.
- Do not interpret blank counts as zero or source description flags as completeness.
- Compare index and Sites records explicitly; do not overwrite either source.
- Keep current canonical-site identity reconciliation as a separate operation.


### D-010 — Keep editorial summaries separate from raw historical descriptions (2026-11-29T01:54:04+02:00)

**Status:** Accepted.

**Decision:** A paraphrase or editorial summary of a historical WTSP description must never be stored in `raw_description` or represented as a verbatim source transcription. Keep summaries in a separate research-notes dataset with an explicit summary type, source artifact, source locator and summary date. Historical source records retain `raw_description: null` until exact source wording has been captured.

**Context:** During the Japan Sites-JP import, readable summaries were prepared from the rendered page, but they were not exact transcriptions. Treating them as raw historical content would falsely imply source fidelity and could corrupt the archival layer.

**Rationale:** Provenance and fidelity must be explicit. A useful summary is not the same thing as a primary source record.

**Consequences:**
- Keep non-verbatim summaries in `data/research-notes/`.
- Mark incomplete historical site-description records as `partial`.
- Capture exact original prose separately when available.
- Keep original language, author/date and translation status explicit when extracting detailed owner introductions.


### D-011 — Preserve cross-artifact discrepancies instead of harmonizing historical records (2026-11-29T01:56:11+02:00)

**Status:** Accepted.

**Decision:** When paired WTSP artifacts (such as an Index file and a Sites description file) disagree or provide different levels of detail, preserve each artifact's value independently and record the discrepancy. Do not select, normalize, correct or merge source values inside either historical record. Reconciliation may occur only in a separate current canonical record with evidence, rationale and a dated change event.

**Context:** The Japan Index-JP and Sites-JP pair has differences in names, URL lists, roles and language codes. Some differences reflect extra alternate URLs or key-person metadata; others are genuine source inconsistencies.

**Rationale:** Historical source fidelity is more important than presenting a superficially tidy unified row. Source differences may reveal editorial history, field-specific conventions or coding ambiguity.

**Consequences:**
- Keep artifact-specific values in separate historical records.
- Generate explicit comparison reports rather than silently harmonizing fields.
- Keep unresolved discrepancies visible until evidence supports a current canonical value.


### D-012 — Do not invent original site codes where a source has none (2026-11-29T01:57:53+02:00)

**Status:** Accepted.

**Decision:** Historical source records must preserve the absence of an original site code. Use `original_site_code: null` and a project-generated `source_locator`/record ID for traceability. Never insert a synthetic project ID into a field intended to preserve the source's own code.

**Context:** The TN2A preliminary survey table lists sites without assigning the later TN2A-## codes used by subsequent source artifacts.

**Rationale:** Original identifiers and project capture identifiers have different meanings and must not be conflated.

**Consequences:**
- Historical-source schema permits a null original site code.
- Each no-code record must still have a stable historical record ID and source locator.
- Any later TN2A code assignment belongs to a separately documented relationship or later source record.


### D-013 — Preserve composite historical evaluation notation exactly

**Status:** Accepted (2026-11-29T02:00:45+02:00).

**Decision:** Historical evaluation fields containing composite strings, arrows, suffixes or multiple catalog grades (for example `◎? ←◎`, `○L←○`, `◎○L←○`, `○←□`) must be preserved verbatim in the historical layer. Do not reduce them to one normalized grade or interpret their semantics without documented evidence. Any current editorial evaluation is a separate record.

**Context:** Index-TN2A includes later evaluation changes, cross-catalog distinctions and notes that cannot be represented faithfully by a single grade symbol.

**Rationale:** Flattening composite marks would erase editorial history and can create false equivalence with current evaluation.

**Consequences:**
- Keep raw composite evaluation notation as source strings.
- Record interpretations separately with evidence and date.
- Preserve the original WTSP symbol meanings and distinguish them from current editorial judgments.


### D-014 — Historical cross-references are not automatic identity merges

**Status:** Accepted (2026-11-29T02:03:44+02:00).

**Decision:** Preserve cross-references between historical WTSP records as explicit, typed relationships. A reference such as “See TN3B-07” or “Including TN2A-14” establishes source lineage/association; it does not by itself prove duplicate identity, authorize merging records, or justify deleting either source observation.

**Context:** The TN2A and TN3B source pairs explicitly refer to the same websites across TRIZ and Around-TRIZ survey cases, while retaining distinct source codes, grades, descriptions and dates.

**Rationale:** Cross-catalog references can represent complementary classification, separate survey observations or a related site; their semantics must not be guessed.

**Consequences:**
- Store cross-references as typed relationship records with source evidence.
- Preserve both historical records and their separate evaluations.
- Make any canonical-site identity reconciliation separately, with evidence and a dated decision.

### D-015 — Distinguish TN2F aggregate survey count from paired World Catalog table rows (2026-11-29T02:20:16+02:00)

**Status:** Accepted.

**Decision:** For TN2F, treat the source page's aggregate count of 68 (6 ◎, 11 ○, 27 □, 24 △) as distinct from the 44 records actually displayed in the paired Index-TN2F/Sites-TN2F World Catalog tables (7 ◎, 10 ○, 27 □). The 24 △ country-worthy candidates are not missing anchors from these paired tables. Preserve the separate 6◎/11○ versus 7◎/10○ discrepancy between the top summary and visible ◎/○ sections.

**Context:** The Index page states that 68 sites were rearranged after 22 irrelevant/neglected sites were omitted from 91 search results. The actual paired table sections contain 7 + 10 + 27 = 44 rows, and the Sites page says it corresponds to the Index page. Neither paired table displays a △ section.

**Rationale:** Conflating the aggregate candidate count with the World Catalog's displayed rows would lead to fabricated or misattributed records and false claims of 24 missing Sites anchors.

**Consequences:**
- Import the 44 actual Index rows and 44 matching Sites anchors.
- Preserve the 24 △ candidates in a separate preliminary-survey dataset, linked to the 2019 source artifact and without synthetic TN2F site codes. Do not mix them into the later 44-row coded Index/Sites pair.
- Preserve both grade-count statements as historical source evidence.
- Link the interpretation to the TN2F full visible-pair quality report.


### D-016 — Model external-code rows in country indexes as cross-catalog occurrences (2026-11-29T03:25:10+02:00)

**Status:** Accepted.

**Decision:** When a country-specific WTSP Index includes rows carrying codes assigned by another WTSP survey/country case (for example TN2A, TN2F or TN3B–TN3E codes in Index-UK), capture each row as a source-preserving cross-catalog occurrence in `data/relationships`, not as a new local country site identity. Resolve the occurrence only by an exact match to an existing `original_site_code` in a captured historical record. Keep unresolved targets null.

**Context:** The UK Index contains 29 local UK codes and 50 external-code row occurrences. Several codes repeat across TRIZ/Around-TRIZ sections or are linked by source notes. Source evaluation, role, name and location fields sometimes differ between the country Index and the referenced case Index.

**Rationale:** Duplicating external codes as local site identities would inflate counts, obscure original provenance and risk false canonical merges. Exact-code resolution is reproducible; name/URL similarity and source “See/Including” notes are evidence for relationships, not automatic identity proof.

**Consequences:**
- Preserve one occurrence per source row, including repeated external codes and source component/row order.
- Preserve the raw evaluation, name, URL, location, language, roles, notes and source count fields.
- Record target case coverage (complete Index capture, targeted subset, or case not captured).
- Treat exact code matches as links to historical records, not canonical entity merges.
- Keep source-referenced identity candidates in a separate reviewable dataset with no canonical ID until editorial approval.
- Do not interpret absence from a targeted subset as proof that the original WTSP case never contained the code.
- Apply this rule first to the UK Stage 4b Index; use it for future country-index imports unless a documented decision supersedes it.


### D-017 — Keep editorial summaries outside historical raw records (2026-11-29T03:29:00+02:00)

**Status:** Accepted.

**Decision:** Historical-source records preserve only information presented by the source artifact and capture metadata. Editorial paraphrases, short summaries, annotations and current interpretations must be stored separately in `data/research-notes` or another explicitly editorial layer, linked to the exact `historical_record_id` and `source_artifact_id`. Mark summaries as non-verbatim and preserve their author/source date and capture date.

**Context:** The UK Sites-UK capture initially placed non-verbatim summaries inside `raw_record`. This was corrected by moving 29 summary-note records to `data/research-notes/uk-site-description-summaries.jsonl` and removing editorial fields from the historical raw records.

**Rationale:** Mixing editorial paraphrase with raw historical values blurs provenance and makes it harder to reconstruct the source. Separate files preserve the historical layer while still making descriptions useful for discovery.

**Consequences:**
- Do not place `editorial_summary_not_verbatim`, current descriptions or editorial judgments inside historical `raw_record` objects.
- Store summaries in linked research-note records with explicit non-verbatim labeling.
- Keep null summaries and source-description absence explicit; do not invent text where the source has none.
- Apply this separation consistently to future country and survey captures; migrate earlier mixed records only through a logged, verified change.


### D-018 — Evidence-gated execution and status reporting (2026-11-29T13:00:00+02:00)

**Status:** Accepted.

**Decision:** Apply the mandatory [WTSP project working protocol](../docs/project-working-protocol.md) to all substantive project work. Verify authoritative state immediately before reporting; distinguish planned, executed, locally committed, remotely pushed and independently verified results; use bounded resumable operations with durable checkpoints; and investigate recovery evidence before redesigning or rerunning a failed operation.

**Context:** The first recursive source-mirror workflow (run 46245923018) was reported as still running based on stale state, although the run had completed with failure. Its log shows that the crawler produced a local commit of 1,357 changed files, but the final push failed with HTTP 408. The remote `main` branch did not contain that commit, and the initial workflow-artifact query returned no artifacts. The run log reports 364 pages, 1,301 asset attempts and 304 failures, with zero queued URLs; these counts do not establish completeness. The local runner commit and capture files must not be represented as remotely preserved or recovered without further evidence.

**Rationale:** Reliable catalog research requires auditable distinctions between intention, execution, persistence and validation. A process status or log line alone is insufficient to establish the state of repository outputs or the completeness of a source mirror.

**Consequences:**
- Verify current GitHub branch/run/artifact state before each status report or write batch.
- Record this incident and any corrections in the activity log.
- First investigate whether any output from run 46245923018 is recoverable from GitHub objects, logs, artifacts or refs; distinguish retrievable bytes from log-only metadata.
- Do not redesign or relaunch the crawler until the recovery assessment is recorded.
- Future mirroring must use bounded batches and durable, independently verifiable checkpoints.
- Do not claim a complete mirror based on zero pending URLs, a successful workflow or attempted capture counts.
