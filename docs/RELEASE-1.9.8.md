# Braven Pulse 1.9.8 — Lean and easy

Klord: too much going on, remove all fluff, kindergartener-simple. Plain words, big buttons, one obvious next step on every screen. No staff function removed.

## Simpler

- Overview: one heading, three plain numbers (Need follow-up, Waiting for staff OK, Done this week), one big Open Fellow queue button, and Who needs help first. Donut chart and metric cards removed; group breakdowns stay in Reports.
- Fellow queue: Find a person, list, case. Show/Sort/Priority/Outcome collapsed under More choices. Fellow facts collapsed under About this Fellow. Plain labels: Why help now, What happened, Redo, Start over.
- Add check-in: Paste the note here, then Next: check it, then Save. Examples collapsed under Use an example; CSV collapsed under Add many from a file (CSV).
- Reports: plain headings (Internship steps, Career groups, Common problems, Campus and year); extra numbers collapsed under More numbers; partner logging stays secondary.
- Settings: Rules, Downloads, History. Download headings and history collapsed; quiet Start over reset at the bottom with confirmation.
- Everywhere: bigger buttons and text, quiet one-line synthetic banner, campus and Reset demoted, campus chip only when a campus is chosen, no duplicate Add check-in button in page headings.

## Preserved

- Synthetic safeguards unchanged: DEMO- seed records, CSV import requires is_synthetic=true plus a DEMO- ID, small-group hiding in reports, safety cases suppress automated drafting, draft approval sends nothing, no live Braven/CRM/email/SMS/server/database connection. Staff workspace only, no fellow-facing view.
- v1.9.7 and earlier remain downloadable. v1.9.1 preserved unchanged.

## Verification

Full sandboxed npm run check: core, static audit, and flow pass, including new lean checks. Rendered tablet/mobile geometry, reduced-motion, and console still need live-browser verification after publishing.
