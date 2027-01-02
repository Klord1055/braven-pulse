# Braven Pulse v2.2.0

One page: **Who needs help first**, now with a synthetic cohort of 100 practice Fellows.

## What changed

- 100 synthetic Fellows (`DEMO-` IDs, `is_synthetic=true`): the 8 named seeds from v2.1.0 plus 92 generated records, varied by goal, the bar, where they stand, why they need help, next step, and due date. The cohort is deterministic: same 100 people every load.
- Plain trends at the top of the same page: total people, overdue, due in the next 7 days, done, top blockers, and top next steps. Counts only, no charts, no reports page.
- Small groups stay hidden: any blocker or next-step group under 5 people is not shown.
- The list renders 25 people at a time with a Show more people button and a Showing count, so 100 people stay fast. Search still searches everyone.

## Kept

Tap a name, Why, Goal, The bar, Where they stand, Next step and due date, Send this fixed template (not AI, approving sends nothing), Done with Undo, Add a note, search as the only filter, consistent spacing, identical avatar circles, big buttons, responsive stacking, staff-only synthetic boundary, and preserved v1.9.1 unchanged. No settings, no reports page, no partner logging, no file import. Earlier releases remain downloadable.

## Verify

`npm run check` — core logic (100-person cohort, varied and deterministic, plain trends, small groups under 5 hidden, 25-at-a-time paging), static audit (one page, trends present, removed fluff absent), and flow test (first 25 of 100, trends counts, show more, search, add a note, plain errors).
