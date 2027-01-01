# Braven Pulse 1.9.4 — Clean operational workspace

## Changed

- Removed explanatory prototype, sample-data, staff-time, weekly-checklist, and production-gap copy from the product interface.
- Renamed operational surfaces to match a working staff workspace: Reports, Exports, Activity Log, current workspace records, and active workspace status.
- Kept the synthetic-data safeguards in behavior: seed records remain fictional, CSV imports still require `is_synthetic=true` and a `DEMO-` ID, aggregate small-cell suppression remains active, safety cases still suppress automated drafting, and draft approval still sends nothing.
- Retained the v1.9.3 Fellow outcomes donut and legend spacing correction.
- Added the comprehensive [Braven Pulse System Guide](./BRAVEN_PULSE_SYSTEM_GUIDE.md), covering every section, connection, data flow, rule, export, and synthetic-data boundary.
- Updated the site root to redirect to v1.9.4 so only the newest version is presented as live.

## Preserved

- v1.9.3 and v1.9.2 remain downloadable.
- v1.9.1 remains preserved unchanged.
- No functioning workflow was redesigned.

## Verification

`npm run check` passes:

- Core engine: 20/20
- Static interface audit: 31/31
- Flow checks: all five views render; intake, duplicate protection, dashboard filtering, search, approval reset, completion, reopening, and protected-case behavior pass.

## Limitations

Rendered tablet/mobile pixel geometry, reduced-motion behavior, and browser console output still require live-browser verification after publishing. This build remains synthetic-data only and is not approved for real student data.
