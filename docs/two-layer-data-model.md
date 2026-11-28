# WTSP two-layer data model

**Status:** Proposed project architecture, based on inspection of original WTSP methodology and representative historical indexes.  
**Decision:** Preserve original historical records and current normalized records as separate, linked layers.

## 1. Architectural principle

The catalog must preserve two complementary but non-interchangeable representations:

1. **Historical source record** — what a specific WTSP publication, index, print catalog, registration form or survey case actually recorded at a particular time.
2. **Current catalog record** — the best currently verified representation of a website, including normalized identity, current status, current descriptions, classifications and editorial assessments.

The historical record is not a stale version to be overwritten. It is a primary research artifact. The current record is not a correction that replaces history. It is a maintained interpretation connected to evidence.

Every imported record must retain its source identity even after deduplication. Every current fact that matters must have provenance.

## 2. Logical architecture

```text
Original WTSP publications / forms / survey files
                    |
                    v
        Historical source records
        (immutable, source-faithful)
                    |
          identity reconciliation
          + evidence collection
                    |
                    v
             Current catalog
       (normalized, versioned, verified)
                    |
          generated search / UI views
```

The two layers are connected through explicit relationships, not by sharing one mutable row.

## 3. Layer H — historical source records

### 3.1 Purpose

Represent a row or description exactly as found in an identified historical source. One website may have multiple historical source records:
- The same site can appear in A1 and A2.
- A site can appear in multiple country-team or survey cases.
- A site can appear in both A and C.
- A historical entry may have changed name, URL or evaluation between publications.

### 3.2 Required identity

A historical source record is uniquely identified by its source artifact and its location within that artifact—not by the website name or URL.

Recommended key:

`historical_record_id = source_artifact_id + ":" + source_locator`

Examples of source locators:
- `row:JP-01`
- `anchor:TN3B-64`
- `page:section-04/row-17`

Retain the original printed site code exactly as a separate field. Do not assume it is globally unique.

### 3.3 Required fields

| Field | Meaning |
|---|---|
| `historical_record_id` | Stable ID for this source observation |
| `source_artifact_id` | Which source publication/file contains it |
| `catalog_family` | A, C, or other explicitly documented source |
| `catalog_component` | A1, A2, A3, C1, C2, C3, print catalog, form, etc. |
| `source_version_date` | Publication/update date shown by source, if known |
| `source_locator` | Original row code, anchor, page/section or file location |
| `original_site_code` | Exact code printed in the source |
| `raw_record` | Source-faithful field values, retaining spelling and formatting |
| `raw_description` | Original description text or exact transcription, if present |
| `source_url` | URL of the source artifact |
| `capture_date` | Date this project captured/transcribed the source |
| `capture_method` | HTML extraction, manual transcription, spreadsheet import, OCR, etc. |
| `fidelity_status` | Exact, normalized transcription, partial, OCR-unverified, reconstructed, etc. |
| `notes` | Capture caveats, missing fields, ambiguity |

### 3.4 Immutability

After acceptance, a historical source record must not be silently edited to reflect current reality.

If a transcription error is found:
- Preserve the original captured value.
- Add a correction event with corrected value, reason, reviewer and date.
- Mark whether the correction is a transcription correction or a reinterpretation.
- Keep the original artifact reference.

If a better copy of the source is found, create a new capture/version and link it to the earlier capture. Do not erase the old capture history.

## 4. Layer C — current canonical catalog

### 4.1 Purpose

Represent the website as it is understood and verified now. It is the basis for end-user search, filters, discovery and current editorial descriptions.

A canonical site can be linked to many historical records and many dated observations.

### 4.2 Core entities

| Entity | Purpose |
|---|---|
| `Site` | Stable identity of a coherent website/web presence |
| `SiteURL` | Canonical, alternate, redirected, language-specific and representative URLs |
| `OrganizationPerson` | Site owner, operator, publisher or key person, where evidenced |
| `Observation` | Dated inspection of the live website and its properties |
| `DescriptionVersion` | Versioned site description, with author role and evidence |
| `ClassificationAssignment` | One assignment in a versioned taxonomy |
| `Evaluation` | Historical or current editorial evaluation with rationale |
| `Evidence` | Source supporting a factual claim or editorial judgment |
| `Relationship` | Duplicate/same-as, successor, parent, subsidiary, partner, related methodology, etc. |
| `HistoricalLink` | Relationship between a canonical Site and a historical source record |
| `ChangeEvent` | Auditable change to current data |

### 4.3 Stable site identity

Assign a project-generated opaque ID, for example `site_000001`. Do not derive it from a mutable domain, name, country or WTSP code.

A domain is evidence for identity, not identity itself:
- Domains can change.
- One organization can operate several independent websites.
- A domain can be sold or repurposed.
- A site can redirect to a successor.
- A subdomain may represent a distinct site or a section; decide based on content, ownership and user-facing purpose.

Do not merge sites based only on similar names, shared ownership or redirects. Record uncertain identity relationships for review.

### 4.4 Current record minimum

A current Site record should include:
- Stable `site_id`.
- Current preferred name.
- Current canonical URL (if verified).
- Current operational status (active, partially active, redirected, parked, inaccessible, retired, unknown).
- Country/location, with evidence and confidence.
- Languages observed, with evidence and confidence.
- A concise current description.
- A/C catalog memberships, each with rationale and status.
- Classification assignments with taxonomy version and confirmation status.
- Historical source links.
- Last verified date.
- Record status and editorial owner/reviewer.

Missing or uncertain values must remain unknown/pending, not guessed.

## 5. Evidence and claim provenance

Do not attach one generic source URL to an entire site record and assume it supports every field. Evidence should support individual claims or a clearly defined group of claims.

Recommended evidence fields:
- `evidence_id`
- `subject_type` and `subject_id`
- `claim_type` / field supported
- `source_type`: site-owner, direct-site-observation, independent-third-party, historical-WTSP, project-editorial
- `source_url` or artifact ID
- `page_title`
- `quoted_excerpt` or concise evidence summary
- `observed_at`
- `captured_at`
- `author`
- `confidence`
- `limitations`

A source's claim about itself is not automatically an independently verified fact. Preserve attribution: “the organization describes itself as…” versus “the site was observed to provide…”.

## 6. Versioned descriptions

Descriptions should be stored as versions, not overwritten in place.

At minimum distinguish:
- Historical WTSP description (source text).
- Current surveyor/editor description.
- Site-owner-provided description.
- Editorially revised public description.

For each version record:
- Author and author role.
- Language.
- Created/updated date.
- Verification date.
- Evidence.
- Whether owner-confirmed.
- Supersedes / derived-from links.
- Editorial status (draft, reviewed, published, withdrawn).

A current description may synthesize evidence, but must not be presented as owner-authored unless it is.

## 7. Classification assignments

Keep classification as a multi-valued relationship, not a single text column.

Each assignment records:
- Scheme: A location, B language, C role, D application phase, E application field, F method, X evaluation, or A/C catalog membership.
- Original code and label.
- Taxonomy version/source.
- Order/priority.
- Assigned by.
- Assigned date.
- Confirmation status: owner-confirmed, surveyor-proposed, editor-reviewed, imported-historical, unresolved.
- Evidence/rationale.
- Optional normalized identifier in a separate field.

Never overwrite historical classification with a current taxonomy mapping. Preserve legacy codes and their source version.

## 8. Evaluation model

An evaluation is an independent entity with:
- Evaluation ID.
- Subject site.
- Evaluation framework (historical WTSP or project framework).
- Exact grade string.
- Evaluator.
- Evaluation date.
- Rationale/evidence.
- Confidence/uncertainty.
- Status (historical, proposed, reviewed, superseded).

Historical WTSP grades (◎, ○, □, △, － and source-specific combined forms) must remain distinct from new editorial evaluations. A blank historical grade means not evaluated, not grade －.

## 9. Duplicate reconciliation

Deduplication is a relationship decision, not a destructive merge.

Recommended workflow:
1. Capture each historical row independently.
2. Create candidate current Site records only when there is sufficient evidence of a distinct website.
3. Identify likely duplicate observations.
4. Review name, domain, ownership, content, historical dates and redirects.
5. Link observations to the same Site only when evidence supports identity.
6. Retain all original source codes, source pages, descriptions and grades.
7. Record merge/split decisions with rationale and reviewer.

If uncertain, leave separate Sites and create a `possible_same_as` relationship. False merges are harder to reverse than unresolved duplicates.

## 10. Data storage and publication strategy

Do not choose a database engine before completing the source inventory and import-volume assessment.

Recommended initial architecture:
- **Raw source archive:** source HTML/PDF/XLSX/CSV and faithful extracted copies, with checksums and metadata.
- **Historical records:** append-only JSONL or equivalent structured files, one source observation per record.
- **Current catalog:** normalized structured records with stable IDs and version history.
- **Taxonomies:** separately versioned source and normalized vocabularies.
- **Generated views:** CSV/JSON exports, indexes and user-facing site pages generated from the source data.

Git is suitable for versioned schemas, taxonomy definitions, decisions and manageable text datasets. It may not be the best sole editing interface for a very large multi-user catalog; evaluate a database or content-management layer after measuring actual scale and workflow needs.

Avoid maintaining the same editable facts independently in multiple formats. Designate one authoritative representation for each data layer and generate other views.

## 11. Import pipeline

1. **Inventory** source artifacts and their versions.
2. **Capture** original source files where legally and technically possible.
3. **Extract** source rows without normalization.
4. **Validate capture fidelity** against rendered pages/files.
5. **Assign historical record IDs** and retain printed site codes.
6. **Create reconciliation candidates** without merging.
7. **Resolve website identity** using explicit evidence.
8. **Create current Site records** and link historical observations.
9. **Verify current websites** independently.
10. **Normalize fields** into current taxonomy and standards, preserving original values.
11. **Review** duplicates, classifications, descriptions and evaluations.
12. **Generate** user-facing indexes and search data.
13. **Publish** only records that meet the defined review threshold.

Each pipeline run should produce counts and exception reports: extracted rows, rejected rows, duplicate candidates, unresolved identities, missing fields, malformed URLs, unverified transcriptions and current verification outcomes.

## 12. Non-negotiable invariants

1. No historical source record is deleted because of deduplication.
2. No historical value is silently replaced by a normalized value.
3. Every canonical Site can be traced to its evidence and source observations.
4. Current verification is dated and separate from historical publication dates.
5. Owner statements, direct observations and editorial judgments remain distinguishable.
6. Taxonomy assignments are versioned and retain original codes.
7. Uncertainty is represented explicitly.
8. A/C membership, role, application field and method remain separate dimensions.
9. Historical and new evaluation frameworks never share an ambiguous grade field.
10. User-facing views are generated from curated data; they are not the only copy of the data.

## 13. Open implementation questions

These remain open until the source inventory and data volume are known:
- JSONL files versus relational database for current records.
- Whether descriptions and evidence are stored inline or as linked entities.
- How to handle multilingual descriptions and translations.
- How to version individual fields versus complete record snapshots.
- Which database/search engine is justified by measured scale and editing needs.
- How to expose owner contribution and review workflows.

## 14. Source basis

This architecture is a project design proposal derived from:
- Original WTSP site-as-unit principle and two catalog families.
- Original A/B/C/D/E/F/X indexing schemes.
- Original site-description levels and index fields.
- Actual A1, A2 and C3 historical index structures and their duplicate/source-code notes.

It is not a claim that Toru Nakagawa specified this exact software data model. Any implementation decisions beyond the original methodology are explicitly project extensions.
