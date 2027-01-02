# Braven Pulse

**Latest release: v2.2.0** — [Open Braven Pulse](https://klord1055.github.io/braven-pulse/) · [Direct v2.2.0 app](https://klord1055.github.io/braven-pulse/Braven_Pulse_v2.2.0.html) · [Download `Braven_Pulse_v2.2.0.html`](./Braven_Pulse_v2.2.0.html) · [Release notes](./docs/RELEASE-2.2.0.md)

One page. **Who needs help first.** Tap a name. See why. Do the next step.

100 synthetic practice Fellows, varied by goal, blocker, where they stand, next step, and due date. At the top, plain trends: how many are overdue, due in the next 7 days, and done, plus the top blockers and top next steps. Groups under 5 stay hidden. The list shows 25 people at a time with a Show more people button, so the page stays fast.

Each person shows: Why, Goal, The bar, Where they stand, Next step and due date, a fixed message template to approve or copy, and Done. Staff can search and add a note. That is the whole app. No settings, no reports page.

## Run v2.2.0

Download [`Braven_Pulse_v2.2.0.html`](./Braven_Pulse_v2.2.0.html) and open it in a modern browser. No account, installation, server, or internet connection is required. The packaged release is [`Braven_Pulse_v2.2.0.zip`](./Braven_Pulse_v2.2.0.zip).

## Documentation

- [Braven Pulse System Guide](./docs/BRAVEN_PULSE_SYSTEM_GUIDE.md)
- [v2.2.0 Release Notes](./docs/RELEASE-2.2.0.md)
- [v2.1.0 Release Notes](./docs/RELEASE-2.1.0.md)

## Version policy

v2.2.0 is the newest and only live version. The site root redirects to v2.2.0. Earlier releases remain downloadable for history, and preserved v1.9.1 files in this repository must not be edited.

## Development

Run `npm run check` with Node.js 18 or later.

## Data boundary

Staff only. Synthetic practice records only (`DEMO-` IDs, `is_synthetic=true`). Do not enter real Fellow, staff, credential, or other private data. State is stored locally in the browser. Message drafts are fixed templates, not AI. Approving a draft sends nothing; staff copy it and send it themselves. The app does not connect to Braven or any live student, email, SMS, or CRM system.
