# Daily Decisions — Product Specification (MVP)

## Product goal
Turn the existing source-monitoring pilot into a searchable, editorially verified workers' compensation decisions resource for claims professionals, attorneys, and other industry users.

## MVP workflow
1. Monitor configured official court and administrative sources.
2. Discover candidate decision documents and retain source provenance.
3. Normalize each candidate into a common record.
4. Extract decision date and case/caption information when the source supports it.
5. Assign preliminary subject tags; never represent automated tags as legal conclusions.
6. Route candidates to editorial review.
7. Publish approved records to the searchable Daily Decisions interface.
8. Preserve direct links to the original decision and issuing source.

## Decision record
- Stable internal ID
- Case name / caption
- Jurisdiction (state or federal)
- Court or agency
- Decision type (court, administrative, federal administrative)
- Decision date
- Publication / posting date, when available
- Subject tags
- Short editorial summary
- Key holding / practical significance (editorially reviewed)
- Original decision URL
- Issuing source URL
- First discovered timestamp
- Last verified timestamp
- Editorial status (candidate, in review, approved, rejected, corrected)
- Source monitoring status and provenance

## User experience
- Search by case name, keyword, jurisdiction, court/agency, date range, decision type, and subject.
- Filter to selected states or all jurisdictions.
- Sort newest first and distinguish decision date from discovery date.
- Open the original source document from every record.
- Display a clear editorial verification status.
- Provide saved decisions and alerts in a later account-enabled phase.

## Editorial safeguards
- A discovered link is a candidate, not a confirmed decision.
- A successful source fetch does not establish complete coverage.
- Do not infer a holding from a caption or filename.
- Summaries and practical implications require human review before publication.
- Preserve original source links and dates; record corrections and review history.
- Clearly identify federal programs and statutes so they are not mistaken for state workers' compensation systems.

## Delivery stages
### Stage 1 — reliable source adapters
Implement and test source-specific retrieval, date extraction, deduplication, and source health reporting. California WCAB is the first adapter.

### Stage 2 — editorial review and normalized catalog
Persist candidates in a structured database; create a review queue and approval workflow.

### Stage 3 — searchable web interface
Build jurisdiction, date, court/agency, decision-type, and topic filters; decision detail pages; original-source links.

### Stage 4 — intelligence layer
Add editorial summaries, key holdings, practical claims implications, saved decisions, and configurable alerts.

### Stage 5 — commercial access
Pilot with selected adjusters and claims organizations; introduce individual and organizational subscription tiers after validation.

## Current pilot limitations
The current monitor is not comprehensive nationwide coverage. Some configured sources require manual review or return access errors. The initial interface must disclose source coverage and verification status rather than implying complete coverage.
