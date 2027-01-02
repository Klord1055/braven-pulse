# Braven Pulse v2.3.0

Rebuilt around the v1.9.7 structure and functionality. Not a one-page redesign. Exactly four pages: **Overview, Fellows, Outcomes, Administration** (Administration secondary).

## What changed
- Overview: total, Need support, Making progress, Opportunities secured, Follow-ups due, Needs attention, Upcoming actions, Common barriers (groups under 5 hidden), No recent engagement, Recent changes.
- Fellows: directory table, search, All/Needs support/Making progress tabs, Show/cohort/campus/stage filters, saved filters, sort by needs/name/latest activity/next due/graduation, 25 at a time, export shown Fellows with fixed columns.
- Profile: where now, journey stage, goal, barrier, help given, applications/interviews/warm introductions, engagement, next action owner/action/due/completed, recent activity, record check-in, schedule follow-up/meeting, update progress, record offer.
- Plain statuses only: Needs support, Making progress, Opportunity secured. Status why is shown; staff status change requires a reason and is saved in History.
- Current date is used for stale check-ins; no hardcoded reference date.
- Check-in extraction is explicit: word matching, not AI, verify every field. Duplicate detection kept.
- Outcomes: definitions, period, denominator; internships, job offers, interviewing, progressing; barriers; engagement; cohort/campus/career comparisons suppressed under 5; support provided separated from actual outcomes, after-support sequence not causal proof.
- Administration: rules, synthetic CSV import/export, partner logging, access/data-quality/retention/privacy, history, start over. Export column mapping removed.
- Synthetic cohort of 100 practice Fellows. No safety drafting block; fixed template drafts for every case, approving sends nothing.
- Quiet enterprise UI, dark readable text, identical avatar circles, aligned search/Show/Sort, responsive desktop/tablet/mobile.

## Kept
v1.9.7 archived unchanged. v1.9.1 preserved unchanged. Synthetic safeguards, small-group suppression, local browser storage, prior releases downloadable.

## Prototype limit
No login, permissions, shared database, or live Braven connection. Do not use with real records. Shared use needs a secure backend and institutional approval.

## Verify
`npm run check` — core, static audit, and flow behavior tests.
