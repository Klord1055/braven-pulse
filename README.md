# Braven Pulse

An independent prototype for staff who review Fellow check-ins and plan follow-up. This project is unaffiliated with Braven. Use fictional data only.

## Try the demo

Download [braven-pulse.html](./braven-pulse.html) and open the saved file in a modern browser. The logo, font, styles, application logic and eight sample records are embedded. No installation, network connection or account is required.

1. In **Fellow intake**, choose a sample note. Review the extracted details and any gaps.
2. Save the profile. In **Intervention queue**, check why the Fellow was flagged, edit the draft and record a decision. No messages are sent.
3. Open **Outcomes & insights** to see grouped results. Small groups may be hidden to reduce disclosure risk.
4. In **Rules & exports**, review priority rules and download demo CSV files.

Changes may persist in local browser storage. Reset demo restores the sample records and rules. Export any demo work you want to keep first.

## Development

Use Node.js 18 or later and run `npm run check`. The standalone application contains its own inline logic. Keep it synchronized with the reference implementation in `src/core`. Test fixtures live in `data`, checks in `tests`, and release notes and limitations in `docs`.

## Scope

This is a demonstration with no authentication, production database, messaging provider or live CRM connection. Never use real Fellow records. Braven branding belongs to its respective owner. Inter is distributed under the SIL Open Font License included in the HTML.
