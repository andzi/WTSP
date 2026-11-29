# WTSP project working protocol

**Version:** 1.0  
**Adopted:** 2026-11-29  
**Applies to:** All substantive research, source acquisition, data processing, repository and publication work in this project.

This protocol operationalizes the project's research, provenance, logging and versioning principles. It governs how work is performed and how status is reported; it does not replace the original WTSP methodology.

## 1. Evidence before status

Before stating the current state of a task, workflow, branch, commit or publication:
1. Query the authoritative source immediately before reporting (GitHub API/repository for repository state; Actions API for run state; source URL for live-source state).
2. Record the observation time and exact identifier (commit SHA, run ID, job ID, artifact path, URL).
3. Distinguish observed facts from interpretation and planned work.
4. If the authoritative source cannot be queried, say so and do not present a previous observation as current.

A status observed earlier is historical evidence, not proof of present status.

## 2. Separate intention, execution and durable result

Never conflate these states:
- planned or designed;
- code/file written in a working environment;
- command or workflow started;
- process completed;
- local output created;
- output committed locally;
- commit pushed to the intended remote branch;
- remote commit and files fetched back and verified;
- result independently validated against completion criteria.

Report the highest state actually evidenced. A successful process is not proof of a correct or complete result.

## 3. Preflight before modifying the repository

Before every write batch:
1. Fetch the current default branch head and inspect its commit SHA.
2. Inspect relevant paths and existing content.
3. Check for concurrent changes since the last inspection.
4. Identify exact files to create/update and preserve unrelated work.
5. Use small, coherent writes. For updates, use the current blob SHA.
6. If the branch head changes unexpectedly, stop the write batch, fetch the new state, reconcile, then continue. Never overwrite based on stale content.

## 4. Bounded execution and durable checkpoints

For long-running acquisition, extraction or transformation:
1. Define scope, inputs, outputs, success/failure categories, limits and a measurable checkpoint before execution.
2. Process bounded batches rather than relying on one long, opaque run.
3. Persist each completed batch's outputs, manifest, checksums and cursor/checkpoint before proceeding to the next batch.
4. Ensure an interrupted run can resume from durable state without losing prior completed work or duplicating records.
5. Set explicit request timeouts, retry/backoff rules, response-size limits and concurrency/rate limits.
6. Preserve failures and unavailable responses as evidence, but do not count error pages or invalid responses as successful source captures.
7. Do not start a replacement run until the previous run's authoritative state and recoverable outputs have been checked.

## 5. Independent validation

Validate results separately from the process that produced them. Depending on the task, verify:
- remote branch and commit ancestry;
- expected files and exact paths;
- file byte counts and cryptographic checksums;
- manifest-to-file correspondence;
- record counts, uniqueness, required fields and source relationships;
- retry and failure classifications;
- completeness against an independently assembled source/scope inventory;
- reproducibility from committed code and documented inputs.

A zero-length queue, successful exit code, green workflow or high capture count is not by itself a completeness test. State the denominator, scope and exclusions for every coverage claim.

## 6. Recovery before redesign or rerun

After a failed or interrupted operation:
1. Freeze assumptions; do not immediately launch another run.
2. Query the current run, job, step and logs.
3. Inspect workflow artifacts, remote refs, branch history and any durable manifests/checkpoints.
4. Separate recoverable outputs from log-only evidence and irretrievable local state.
5. Record what can and cannot be recovered, with evidence.
6. Only then choose whether to resume, retry, repair or redesign.

Do not claim local runner files are recoverable unless an artifact, remote object or other retrievable copy is verified.

## 7. Source and catalog integrity

- Preserve original source bytes before parsing, normalization or editorial interpretation.
- Keep historical WTSP content and grades distinct from current verification and new editorial assessments.
- Record source URL, final URL, capture time, response status/type, byte count and checksum where applicable.
- Research actual websites, not only isolated pages; keep catalog scope and source-mirroring scope explicit.
- Never fabricate missing descriptions, classifications, source links, dates or evaluations.
- Distinguish owner statements, source facts, observed current facts and editorial judgments.

## 8. Logs, decisions and version history

Follow [project logging and versioning](project-logging-and-versioning.md):
- Append a dated activity entry with ISO 8601 timestamp and explicit offset.
- Record material decisions in `decisions/README.md` with stable IDs, rationale and consequences.
- Commit logs and decisions with the work.
- Record exact commit SHAs and validation results.
- Fetch changed files from GitHub after the write and verify their content.
- Corrections are appended transparently; do not silently rewrite past reports.

## 9. User-facing reporting

Keep progress updates concise and factual. Each substantive update should state:
- current verified step/status;
- key result and evidence identifier;
- blocker or uncertainty, if any;
- next concrete action.

Do not give unsupported ETAs. If estimating, state assumptions and uncertainty. Do not say "complete" until the documented completion criteria have been independently demonstrated.

## 10. Stop conditions

Pause and investigate instead of continuing blindly when:
- remote state differs from the expected state;
- a write could overwrite concurrent work;
- a process reports success but outputs are missing or inconsistent;
- failures are not classified;
- a checkpoint cannot be resumed safely;
- a completion claim lacks a defined scope or denominator.

The default response to uncertainty is to inspect and preserve evidence, not to guess.

## Change history

- **v1.0 — 2026-11-29:** Initial adoption after the failed full-mirror workflow exposed stale status reporting, non-durable runner output and an unverified push outcome.
