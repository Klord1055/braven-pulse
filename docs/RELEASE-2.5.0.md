# Braven Pulse v2.5.0

Function updates inside the older v1.9.7 look. No blue redesign, no color change.

## Look kept
- Exact v1.9.7 colors and formatting base: dark navy sidebar, red accent, paper background, rounded shadowed cards, purple-tint avatars.
- Aligned spacing from v1.9.9: search / Show / Sort grid aligned, identical 40px avatar circles including Casey, responsive stacking desktop/tablet/mobile.
- Removed the v2.3.0/v2.4.0 white-sidebar blue enterprise override layer.

## Function
- Four pages: Overview, Fellows, Outcomes, Administration (tucked away).
- 100 synthetic Fellows. Plain statuses: Needs support, Making progress, Opportunity secured.
- Journey: Exploring, Preparing, Applying, Interviewing, Opportunity secured, Career progression.
- Next action with owner, action, due date, completed state. Engagement, support effectiveness, cohort/campus comparisons in Outcomes, small groups under 5 hidden.
- Plain settings/status language, current date (no hardcoded reference date), extraction is word matching not AI with verify warning.
- Fixed template messages, every case draftable, reviewing sends nothing, no safety drafting block.
- Cleanup: no duplicate Show dropdown/sections, internal language hidden, one source of truth normalization, exports only in Administration, one CSV template.

## Kept
v1.9.7 archived unchanged. v1.9.1 preserved unchanged. Prior releases downloadable. Local browser storage only.

## Prototype limit
No login, permissions, shared database, or live Braven connection. Do not use with real records. Shared use needs a secure backend and institutional approval.

## Verify
`npm run check` — core, static audit, and flow behavior tests.
