# Braven Pulse 1.9.5 — Clarity and readability pass

## Changed

- Fellow queue now has an explicit **Sort by** control: Priority first (default), Name A–Z, Last check-in newest first, or Graduation year soonest first. The list heading states the active sort, and Clear filters also resets the sort.
- Removed the dead `jumpQueue` handler; every button now declares `type="button"`.
- Accessible labels added for the priority-change reason, CSV file input, and each export column-name input. Selected Fellow rows use `aria-current`; the outcomes chart no longer nests a button role around its slice buttons; report view toggles expose `aria-pressed`.
- Plain-language copy: Settings heading matches the nav, Reports and Settings use top-level headings, rule labels say what they mean, "Hide groups smaller than" replaces small-cell jargon, the follow-ups card label matches its number, activity times show date and UTC, and the reset dialog states everything reset removes.
- Approval clarity: the queue states approving does not send anything and the text must be copied to send. Copying an empty draft now explains instead of doing nothing.
- CSV import states up front that rows must have `is_synthetic=true` and a `DEMO-` ID.
- Readability: final override raises small text (tags, table, legends, captions, quiet actions) to at least 12px, darkens muted text for contrast, enlarges quiet/table actions, and strengthens visible focus outlines. Reduced-motion rules retained.
- Package metadata no longer calls the build a prototype.

## Preserved

- Synthetic safeguards unchanged: fictional `DEMO-` seed records, CSV import requires `is_synthetic=true` plus a `DEMO-` ID, small-group suppression in reports, safety cases suppress automated drafting, draft approval sends nothing, and no live Braven/CRM/email/SMS/server/database connection.
- v1.9.4, v1.9.3, and v1.9.2 remain downloadable. v1.9.1 remains preserved unchanged.
- No workflow was redesigned; navigation stays Overview, Fellow queue, Add check-in, Reports, Settings, with Exports and Activity Log inside Settings.

## Verification

See the v1.9.5 verification report from the build pass: core engine, static audit (including new sort/label/button/readability checks), and flow checks run sandboxed.

## Limitations

Rendered tablet/mobile pixel geometry, reduced-motion behavior, and browser console output still require live-browser verification after publishing. This build remains synthetic-data only and is not approved for real student data.
