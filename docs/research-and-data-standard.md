# Research, record and quality standard

This document translates the original WTSP guidance into an operational standard for this repository. Where it adds procedures beyond the historical WTSP documents, those procedures are project extensions and must not be attributed to Toru Nakagawa.

## 1. Research unit: the website

The target is a website or coherent web presence, not an isolated article, PDF, social post or search result.

Start with the domain or representative entry point. Inspect:
1. Homepage.
2. About / organization / team page.
3. Main navigation and representative content.
4. Relevant methodology, service, publication, training or project pages.
5. Contact / ownership information where publicly available.

Use internal site search where available. Record the pages actually inspected.

If the domain is unavailable, redirecting, parked, or only a representative page remains, record that condition. Do not silently treat a page as a functioning website.

## 2. Discovery workflow

Use multiple discovery routes:
- Known resources and recommendations from practitioners.
- Country and language surveys.
- Methodology- or application-specific surveys.
- Search-engine research.
- Links and references from already verified sites.
- Site-owner submissions and community suggestions.

Internet search is a discovery mechanism, not proof of quality or relevance. Search results can be noisy, duplicate, stale and biased toward English-language or SEO-visible sites.

## 3. Research stages

### Stage 1 — Candidate capture
Record at minimum:
- Candidate name.
- Domain or representative URL.
- Discovery source.
- Discovery date.
- Initial reason for relevance.
- Research status.

Do not reject a candidate solely because some metadata is not yet known.

### Stage 2 — Site verification and brief introduction
Visit the actual site. Record:
- Whether it is accessible.
- Canonical domain and redirects.
- Actual site name.
- Country / operating location, if evidenced.
- Languages observed.
- Owner / organization, if evidenced.
- A factual brief introduction (original WTSP guidance: roughly 3–10 lines).
- Pages inspected and date inspected.

### Stage 3 — Basic index record
Complete, where supported:
- Site name and domain.
- Country and language.
- Main role(s).
- Evaluation (if editorially assessed).
- Single-line description (approximately 70 characters).
- Description author and date.

Missing role or evaluation should remain explicitly pending rather than guessed.

### Stage 4 — Standard description
The original WTSP standard form is intended to be completed by the site owner or a knowledgeable key person. It includes roles, application phases, application fields, methods and a 5–10-line introduction.

An external researcher may propose classifications, but must label them as provisional and distinguish them from owner-confirmed selections.

### Stage 5 — Optional extended description
For important sites, invite the owner or key person to provide a fuller description (historically 2–5 or more A4 pages). This is an optional enrichment, not a prerequisite for candidate capture.

### Stage 6 — Editorial review
Review factual accuracy, classification, duplication, provenance, description quality and evaluation rationale. Preserve reviewer identity and date.

## 4. Evaluation

Retain the original WTSP grade symbols and meanings: ◎, ○, □, △, －.

Evaluation should consider multiple aspects identified in WTSP, including quality, attractiveness, accessibility, scope and the site's role. The original philosophy also emphasizes uniqueness, novelty and originality, including for small or less visible sites.

For each new evaluation, store:
- Grade.
- Evaluator.
- Evaluation date.
- Evidence and rationale.
- Confidence / uncertainty.
- Whether owner input was received.
- Whether the grade is historical WTSP or a new project assessment.

Do not turn grades into a numeric score unless a separately documented, transparent rubric is introduced. Do not silently equate the grades with traffic or popularity rankings.

## 5. Provenance and evidence

Every important factual claim should be traceable to a source. Distinguish:
- Site-owner claims.
- Direct observations by researcher.
- Independent third-party evidence.
- Historical WTSP source material.
- Project editorial interpretation.

Record source URL, page title, access date, relevant excerpt or summary, and the record/claim it supports. Preserve archived or historical source references when current pages change.

Do not fabricate contact details, people, affiliations, country, language, credentials, dates, methods or impact.

## 6. Duplicate management

A single organization may operate multiple distinct websites; a single website may cover multiple methods or countries. Do not merge records merely because names are similar.

Use:
- Stable internal site ID.
- Canonical domain.
- Alternate domains and URLs.
- Duplicate/same-as relationships.
- Source observation IDs.

When merging duplicate candidate observations, preserve every discovery source and historical WTSP code.

## 7. Suggested data entities

The following is a project data-model proposal, not an original WTSP schema:

- **Site** — stable identity of a website.
- **Organization / Person** — operator, owner or key person.
- **Site URL** — canonical, alternate, language-specific and representative URLs.
- **Site observation** — dated verification of accessibility and content.
- **Site description** — versioned editorial or owner-authored description.
- **Classification** — role, application phase, field, method, country, language.
- **Evaluation** — grade, evaluator, rationale, date and confidence.
- **Source** — evidence reference and provenance.
- **Relationship** — related sites, parent organizations, successor domains, duplicates and methodology links.
- **Change event** — version history and editorial decision.

Keep source facts, normalized entities, editorial assessments and UI presentation separate.

## 8. Data quality checks

At minimum, check:
- URL syntax, redirects and reachability.
- Domain-level URL rather than deep-link-only records.
- Duplicate and near-duplicate candidates.
- Missing site name, country, language, role or description.
- Invalid or undocumented classification codes.
- Conflicting owner / organization information.
- Unsupported evaluation grades.
- Stale verification dates.
- Broken internal and external links.
- Missing source attribution.
- Accidental replacement of historical values.

## 9. Editorial writing standard

Descriptions should be concise, specific and useful:
- Say what the site actually provides.
- Identify its distinctive contribution.
- Name relevant methods and application areas only when evidenced.
- Avoid promotional adjectives unless clearly attributed.
- Do not copy marketing claims as independently verified facts.
- Explain limitations or uncertainty when relevant.
- Preserve the site's own terminology where useful, with clarification for readers.

## 10. Modernization rule

Modern search, filters, database storage, APIs and generated catalog views may improve usability. They must not erase the original WTSP concepts, historical grades, role taxonomy, source lineage or editorial intent.

The original WTSP guideline notes that a proposed database system was not adopted at the time; the catalogs were practically generated using Excel index tables. Any modern database architecture is therefore a new implementation decision, not an original WTSP technical requirement.
