# Project logging, versioning and decision control

**Policy status:** Adopted 2026-11-29.  
**Time standard:** Record timestamps in ISO 8601 with explicit UTC offset. Project work currently uses Europe/Vilnius local time (EET/EEST as applicable); also retain UTC when useful.

## 1. Three mandatory records

Every substantive work session must update these records:

1. **Activity log** — what was inspected, changed, tested, committed, deferred or blocked, with date and time.
2. **Decision log** — decisions made, alternatives considered, rationale, consequences, status and date/time.
3. **Version history** — Git commit SHA(s), changed files, validation performed and resulting repository state.

Do not rely on chat history as the only project record.

## 2. Activity log requirements

Use `logs/YYYY-MM-DD.md`, one file per working date. Each entry must include:
- Local timestamp with offset (e.g. `2026-11-29T01:49:01+02:00`).
- Optional UTC timestamp.
- Work session or step ID.
- Objective.
- Actions performed and source artifacts inspected.
- Files changed.
- Commit SHA(s).
- Validation and verification results.
- Findings and unresolved issues.
- Next step / handoff.

Log work in chronological order. If a correction is needed, append a correction entry; do not silently rewrite history.

## 3. Decision record requirements

Use `decisions/README.md` as the decision register. Every material decision must have:
- Stable ID (D-001, D-002, ...).
- Date and time (ISO 8601 with offset).
- Status: proposed, accepted, superseded or rejected.
- Decision statement.
- Context/problem.
- Alternatives considered, where material.
- Rationale.
- Consequences and implementation tasks.
- Links to related documentation, issues and commits.

A decision must not be retroactively changed to make the history look different. Supersede it with a new decision and link both.

## 4. Versioning rules

- Git commit history is the authoritative file-change history.
- Use small, coherent commits with meaningful messages.
- Do not amend or force-push shared project history unless explicitly authorized and necessary.
- For data imports, retain source artifact version/date, capture date, capture method, fidelity and checksum where available.
- For schemas and taxonomies, use explicit version identifiers and document breaking changes.
- For research outputs, record the research date and source snapshot date separately.
- For generated datasets, record the exact input source versions and generation method.
- Never confuse a commit timestamp with the date a source was published or a website was verified.

## 5. Session closeout checklist

At the end of each substantial work session:
1. Update the activity log.
2. Add or update decisions if a material choice was made.
3. Commit all log and decision updates.
4. Verify the commit SHA and fetch changed files back from GitHub.
5. Report concise status, commit(s), validation, open issues and next action to the user.

If no repository change was made, still log a substantive research session when it produced findings or changed project direction. State clearly when a task is blocked or only partially completed.

## 6. ChatGPT handoff rule

When work continues in another chat/session, first read:
- `README.md`
- `logs/README.md` and the latest activity log
- `decisions/README.md`
- The relevant task documentation and current Git status/commit history

Continue from recorded state; do not assume the previous session's last stated intention was completed.

## 7. Integrity

Never invent timestamps, commit SHAs, verification results or completion status. If the exact time is unavailable, state the precision (date-only, approximate, or source commit time). Keep user-visible progress claims consistent with the repository evidence.
