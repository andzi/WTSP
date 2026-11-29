# Recovery assessment — failed WTSP mirror run 46245923018

**Assessment date:** 2026-11-29  
**Run:** https://github.com/andzi/WTSP/actions/runs/46245923018  
**Job:** 141292932136 (`mirror`)  
**Current repository branch checked:** `main`

## Finding

The failed run's captured source files are **not currently recoverable from the GitHub repository surfaces inspected**. The workflow logs preserve useful operational metadata and file-path listings, but not the raw response-body bytes. No downloadable workflow artifact was returned. The short local commit ID shown in the runner log (`ab1cbbb`) is not resolvable through the GitHub commit API. The only branch ref returned by the repository's matching-heads query is `refs/heads/main`.

This is a bounded finding about the accessible GitHub surfaces, not proof that no copy exists anywhere outside them.

## Evidence checked

| Evidence source | Observation | Implication |
|---|---|---|
| Workflow run API | Run completed; conclusion `failure`; updated 2026-11-29T10:34:44Z | The operation is no longer running |
| Job API | Crawl step succeeded; commit/push step failed | Acquisition process and persistence step must be assessed separately |
| Job logs | Local commit `ab1cbbb`, message `Mirror WTSP source pages and linked files`; 1,357 files changed | Runner workspace contained a substantial local output set |
| Job logs | Final push failed with HTTP 408 and unexpected sideband disconnect | Remote persistence was not established |
| Job logs | Result line: 364 pages, 1,301 asset attempts, 304 failures, 0 remaining | Run metrics only; zero queue does not prove complete source scope |
| Workflow artifacts API | Empty artifact list | No Actions artifact bundle is available through this endpoint |
| GitHub commit API | Lookup of `ab1cbbb` returned 422, no commit found | The local commit is not available as a resolvable remote commit |
| Git refs API | Only `main` returned by matching-heads query | No alternate branch ref was found |
| Remote `main` history | Current main descended from the pre-incident head `c8452ee13692c7e7d079d1118e5ffa7e2ca7db6d` through the corrective protocol commits; no mirror commit in that ancestry | The failed run's commit is not part of the current branch history |

## What is recoverable

- Run and job metadata, including timestamps and final conclusions.
- Full text of the job logs.
- The reported result counters.
- The local commit's short ID, commit message and changed-file count.
- A large set of logged `create mode` file paths, including the timestamped capture directory.
- Evidence of the HTTP 408 push failure.

## What is not recovered

- The runner's local Git object database or full commit object.
- The raw captured page and asset bytes from the failed run.
- The timestamped mirror manifest and cumulative URL inventory as files.
- A durable checkpoint that can be resumed from the failed run.

The logs list paths, not file contents. Reconstructing the raw mirror from those logs is therefore not possible. Re-fetching the URLs would be a new acquisition operation, not recovery of the original response bytes.

## Decision and next step

Do not attempt to resume from the failed run's local state, and do not claim its 1,357-file local commit was preserved remotely. Preserve the log-derived evidence as a record of the failed attempt.

Before redesigning or relaunching the crawler, inspect the current crawler and workflow against the adopted [working protocol](../project-working-protocol.md), then define a small first batch whose outputs, manifest, inventory and checkpoint are committed and fetch-back verified before expanding the batch. The redesign must explicitly address durable per-batch persistence, retries, URL normalization/quoting, failure classification, response-size/time limits, and independent scope completeness checks.
