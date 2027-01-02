# Braven Pulse 1.9.6 — Staff-only workspace clarity

## Changed

- The Overview button previously labeled "View all Fellows" opened the Fellow queue and read like a fellow-facing view. It now says **Open Fellow queue**, matching the staff navigation it opens. There is no fellow-facing view in Braven Pulse; this is a Braven staff workspace only.
- Page title changed from "Fellow Support Workspace" to **Staff Workspace**.
- Overview subtitle changed from "Here is your Fellow support overview" to "Staff overview of Fellow follow-ups."
- The outreach draft label changed from "Suggested message" to **Draft message to Fellow — staff review**, making clear staff draft, approve, and copy the text; approving still sends nothing.
- README, package metadata, and the system guide now describe Braven Pulse as a staff workspace, and the guide states there is no fellow-facing view.
- Static audit gained checks that fellow-facing view wording stays out and the staff labels stay in.

## Preserved

- Synthetic safeguards unchanged: fictional `DEMO-` seed records, CSV import requires `is_synthetic=true` plus a `DEMO-` ID, small-group suppression in reports, safety cases suppress automated drafting, draft approval sends nothing, and no live Braven/CRM/email/SMS/server/database connection.
- v1.9.5, v1.9.4, v1.9.3, and v1.9.2 remain downloadable. v1.9.1 remains preserved unchanged.
- No workflow was redesigned; navigation stays Overview, Fellow queue, Add check-in, Reports, Settings, with Exports and Activity Log inside Settings.

## Verification

Core engine, static audit (including new staff-only wording checks), and flow checks run sandboxed. See the v1.9.6 verification report from the build pass.

## Limitations

Rendered tablet/mobile pixel geometry, reduced-motion behavior, and browser console output still require live-browser verification after publishing. This build remains synthetic-data only and is not approved for real student data.
