# Repository preservation and reorganization — 2026-11-30

## Purpose

This report records the verified repository state before restructuring. It defines what must be retained, how original WTSP evidence relates to research findings, and what may be archived. It is an inventory and preservation specification, not a claim that the original Osaka Gakuin site has been completely mirrored.

## Snapshot and provenance

- Repository: https://github.com/andzi/WTSP
- Inspected branch: `main`
- Inspected commit: `a192fc893ba3fa1b5d01be041d4abc1e97a3bb8d`
- Commit date: 2026-11-29 22:34:08 UTC
- Snapshot inspection date: 2026-11-30
- Recursive Git tree: 6,175 entries (4,020 blobs; 2,155 tree entries); GitHub reported `truncated=false`.

A preservation branch named `legacy-mess` and a working branch named `main-reorganization` were created at the inspected commit. The original `main` ref has not been moved or rewritten.

## Verified repository inventory

| Existing path | Verified blob count | Role / treatment |
|---|---:|---|
| `eWTSP/` | 1,075 | Existing original-site mirror corpus. Preserve; audit its URL coverage and file integrity before claiming completeness. |
| `eWTSP-html/` | 83 | Country/language HTML-only mirror output. Preserve independently from the broader corpus. |
| `data/` | 2,750 | Structured records, source inventories, extraction results, queues, checkpoints and research data. Preserve and document by dataset. |
| `docs/` | 56 | Methodology, architecture, provenance standards, source inventories and detailed research reports. Preserve and make discoverable. |
| `reports/` | 4 | Consolidated coverage and capture reports. Preserve. |
| `scripts/` | 17 | Research and capture utilities. Review usage and provenance before classifying as active or obsolete. |
| `.github/` | 23 | Workflow definitions. Review each workflow's purpose and current references before disabling or archiving. |
| `schemas/` | 6 | Data schemas. Preserve. |
| `decisions/` | 1 | Recorded project decisions. Preserve. |
| `logs/` | 2 | Operational logs. Retain where they document reproducible research or explain a workflow outcome; archive disposable run noise only after review. |
| `sources/` | 1 | Source material. Preserve pending content review. |

Counts are Git blob counts, not counts of logical pages or unique source URLs. Directory entries are excluded.

### Existing original-site mirror: `eWTSP/`

The existing tree contains original WTSP material, including (non-exhaustive examples):

- Core policy and method pages: A1 Policies, A2 Organization, A3 Platform, A4 Guidelines, A5 Accesses, A6 Outputs, A7 Working Manuscripts, A8 World WTSP Catalogs and A9 Introduction for Users.
- News series: B1–B7 (2017–2023) and their linked resources.
- `eWTSP-WorldCatalog/` and `eWTSP-Outputs/`.
- `_linked-assets/` with locally captured documents and other linked resources.
- `eSIReview/` and other historical material.

Among the 1,075 blobs under `eWTSP/`, extension counts include 325 `.html`, 209 `.pdf`, 37 `.docx`, 42 `.doc`, 6 `.xls`, 4 `.xlsx`, 355 `.gif`, 19 `.png`, 48 `.jpg`, 5 `.css`, 2 `.js`, and 7 `.mp4`. There are also files with unusual or missing extensions. These are repository filename-extension counts, not verified MIME types.

The folder already has substantial original content; it must not be replaced with a skeleton. The next mirror audit must map each local file to its exact source URL, identify missing source resources, and distinguish pages from assets. Do not infer full-site completeness from the file count.

### Country HTML mirror: `eWTSP-html/`

The 83 blobs are all `.html` files. The country-by-country status report is:

- `docs/research-reports/ewtsp-country-html-mirror-status.md`
- `docs/research-reports/ewtsp-mirror-verification-2026-11-29.md`
- Workflow: https://github.com/andzi/WTSP/actions/runs/46317878525

The completed 70-task operation is a separate, explicitly scoped HTML-only capture. It does not certify completeness of the broader `eWTSP/` mirror or the original WTSP website as a whole.

## Findings and research that must remain accessible

The following existing reports and datasets are substantive project findings, not disposable workflow debris:

1. **Foundation and original methodology**
   - `docs/wtsp-foundation.md`
   - `docs/catalog-architecture.md`
   - `docs/original-indexing-schemes.md`
   - `docs/original-forms-and-workflow.md`
   - `docs/historical-catalog-observations.md`
   - `docs/research-and-data-standard.md`
   - `docs/two-layer-data-model.md`

2. **Original source discovery and mirror**
   - `docs/source-corpus-inventory.md`
   - `docs/research-reports/nakagawa-triz-sitemap-english-url-compass-2017.md`
   - `docs/research-reports/full-mirror-operation-2026-11-29.md`
   - `docs/research-reports/repository-wide-html-source-archive-2026-11-29.md`
   - `docs/research-reports/linked-source-assets-archive-2026-11-29.md`
   - `docs/research-reports/remaining-docx-pdf-source-archive-2026-11-29.md`
   - `reports/source-mirror-link-inventory-2026-11-29.md`
   - `reports/mirror-status-2026-11-29.md`

3. **Historical catalog extraction and reconciliation**
   - Country/source extraction reports under `data/historical-records/`
   - TN2A and TN2F import-quality and comparison reports
   - TN3A–TN3E source re-access, rendered-row, metadata and count-reconciliation reports
   - `reports/wtsp-catalog-record-coverage-2026-11-29.md`

4. **Cross-catalog relationships and identity resolution**
   - TN2A–TN3B and TN2A–TN3C/TN3D/TN3E cross-reference reports
   - TN3B/TN3C/TN3D/TN3E–TN2F cross-reference report
   - UK cross-catalog occurrence and resolution reports
   - MindTools identity-candidate and verified relationship-cluster records
   - SIG X1BZ/X2TL import-quality report

5. **Country research and source capture**
   - Japan, South Korea, Taiwan, Malaysia, Germany and UK reports
   - Owner-site introduction and unfinished-manuscript register captures
   - Listed-site homepage capture progress and occurrence indexes

6. **Execution and quality controls**
   - `docs/project-working-protocol.md`
   - `docs/project-logging-and-versioning.md`
   - `docs/research-reports/mirror-run-recovery-assessment-2026-11-29.md`
   - `decisions/README.md`

The detailed files remain the evidence. Future index pages should link to them rather than copy their content into new summaries.

## Correct conceptual architecture

Keep three layers distinct:

1. **Original evidence** — faithful mirror of the original WTSP site, its source files and linked assets. Preserve original paths and source URLs.
2. **Research knowledge** — extracted historical records, source inventories, comparison results, provenance, audit findings, unresolved questions and editorial decisions.
3. **Modern searchable catalog** — normalized, traceable catalog records, preserving the original domains:
   - **A — World TRIZ Sites**
   - **C — World Around-TRIZ Sites**

A and C are the original WTSP catalog domains, not newly invented subject folders. Historical WTSP evaluation symbols retain their original meanings: ◎, ○, □, △ and －. New editorial evaluations must be separately labeled and must never overwrite or be confused with historical grades.

## Proposed repository navigation (not a destructive file move)

Use navigation and index documents first; do not physically relocate the existing corpus merely to make the tree look cleaner.

- `eWTSP/` remains the original-site mirror.
- `eWTSP-html/` remains the separately scoped country HTML capture.
- `data/` remains structured evidence and working datasets.
- `docs/` remains methodology, architecture and detailed research findings.
- `reports/` remains concise consolidated status and coverage reporting.
- `catalog/` should be introduced only when actual normalized A and C catalog records and their provenance are ready. It must not be created as empty placeholder folders or populated with invented entries.
- `legacy-mess` is the archival branch for the previous repository history. Individual useful research files remain in the working tree; the archive branch is not a substitute for preserving them.

## Cleanup gate

No file or directory may be deleted from the new working branch solely because it was created during a failed workflow. Before any removal, classify it as one of:

- verified source/evidence — retain;
- substantive finding/report/dataset — retain;
- active reproducible tooling — retain and test;
- obsolete duplicate — remove only after identifying the canonical copy and checking references;
- disposable run artifact — archive or remove only after proving it contains no unique evidence.

Before changing the default `main` branch, verify:
- all preservation paths above exist in the candidate tree;
- README and index links resolve;
- source and research inventories link to real files;
- original A/C architecture and historical evaluation semantics are documented;
- capture checkpoints and workflow references remain usable;
- no unreviewed source corpus or substantive finding was dropped.

## Current status

- Preservation branch `legacy-mess`: created at the inspected pre-reorganization commit.
- Working branch `main-reorganization`: created at the same commit.
- Existing `main`: unchanged.
- This commit adds the verified inventory and preservation rules only. No original source, research finding or dataset has been moved or deleted.
