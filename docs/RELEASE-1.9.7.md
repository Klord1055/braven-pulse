# Braven Pulse 1.9.7 — Usability fixes

Staff usability pass on v1.9.6 marked ease of use 7.0/10. This release fixes all 38 marks without redesigning the workspace.

## Fixed

- CSV template now includes `is_synthetic` and an example row; template download sits beside Import CSV; CSV duplicates can update existing, save with a new ID, view imported Fellows, or download skipped rows with reasons.
- Persistent "Staff workspace · Synthetic records only" banner and a warning above the check-in note; dead workspace-context code removed.
- Reports: suppressed groups show an empty hatched bar labeled "Hidden: group smaller than 5", with scope and suppression-reason text. Partner requests are staff-logged operational records with an exact count, staff-only form wording, required partner name, and edit/delete with confirmation. Nothing is sent and no Fellow is selected.
- Queue context is preserved when returning via the sidebar; Overview scope and campus scope chips show why the list changed. Campus scope is labeled, stated for exports, and disabled on Add check-in where it has no effect.
- Outcome changes offer Undo and no longer reset unrelated filters; "Completed or closed" naming and capitalized outcome labels throughout.
- Draft 240-character guide labeled; copying an unapproved draft warns first; resetting an edited draft confirms; rejecting focuses the draft with a revise prompt.
- Duplicate review shows an existing-versus-new diff and blank new fields no longer erase existing values.
- Intake starts blank, examples are labeled "Example loaded", and replacing a typed note confirms first. Plain-language profile guide, Ask next first, capitalized statuses, date input, blockers one per line or comma-separated, and "Select campus" placeholder.
- All 15 export column mappings shown with plain labels, Saved feedback, and restore defaults; export scope and record count stated; one "Download group report (CSV)" name everywhere.
- Settings rules validate displayed ranges with the exact field highlighted, current-name toasts, and confirmed/undoable restore defaults.
- Activity Log leads with plain action text and local times, with download and confirmed clear.
- Overview heading, metric "Open queue" affordance, one priority-reason source, visible Search/Priority/Outcome labels, one tier vocabulary, selected-case change notice, compact facts row, staff vocabulary instead of coach labels, and required priority-change reasons.
- Mobile labeled navigation with urgent context, stacked priority cards with no sideways scrolling, 12px helper / 13px interactive text floor, 40px frequent touch targets, persistent dismissible error/warning toasts, reset dialog described-by with inert background and focus return, and reduced-motion smooth scrolling disabled.
- System guide version policy corrected: v1.9.7 newest and only live; v1.9.6/v1.9.5/v1.9.4/v1.9.3/v1.9.2 downloadable; v1.9.1 preserved.

## Preserved

- Synthetic safeguards unchanged: fictional `DEMO-` seed records, CSV import requires `is_synthetic=true` plus a `DEMO-` ID, small-group suppression in reports, safety cases suppress automated drafting, draft approval sends nothing, and no live Braven/CRM/email/SMS/server/database connection.
- v1.9.6, v1.9.5, v1.9.4, v1.9.3, and v1.9.2 remain downloadable. v1.9.1 remains preserved unchanged.
- Navigation stays Overview, Fellow queue, Add check-in, Reports, Settings, with Exports and Activity Log inside Settings. No fellow-facing view.

## Verification

Core engine, static audit, and flow checks run sandboxed, including new checks for the template, banner, suppressed bars, partner logging, queue preservation/chips, outcome undo, draft safeguards, duplicate diff/actions, export mappings, settings validation, activity log, mobile labels/cards, toasts, reset focus, and reduced motion. See the v1.9.7 verification report from the build pass.

## Known limitations

Rendered tablet/mobile pixel geometry, reduced-motion behavior, and browser console output still require live-browser verification after publishing. This build remains synthetic-data only and is not approved for real student data.
