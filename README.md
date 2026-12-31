# Braven Pulse

**Latest release: v1.9.1** — [Open the live app](https://klord1055.github.io/braven-pulse/Braven_Pulse_v1.9.1.html) · [Download the latest app: `Braven_Pulse_v1.9.1.html`](./Braven_Pulse_v1.9.1.html) · [GitHub release v1.9.1](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.1) · [Release notes](./docs/RELEASE-1.9.1.md)

Braven Pulse is a standalone, offline dashboard demo for staff who review Fellow check-ins, plan outreach, and track outcomes. It supports intake and check-in review, outreach review, follow-up tracking, and aggregate insights. This independent prototype is unaffiliated with Braven. Use fictional / synthetic records only.

## Who it is for

- Staff reviewing Fellow check-ins and deciding who needs follow-up first.
- Staff planning and reviewing outreach before anything is sent.
- Anyone evaluating the prototype workflow with synthetic demo data.

## Open and run the latest release (v1.9.1)

1. Download [`Braven_Pulse_v1.9.1.html`](./Braven_Pulse_v1.9.1.html) — the latest application file, in the repository root — or download it from the [v1.9.1 GitHub release](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.1).
2. Open the saved file in a modern browser. Fonts, branding, demo records, and logic are embedded.
3. No account, installation, server, or internet connection is required.

The packaged release is [`Braven_Pulse_v1.9.1.zip`](./Braven_Pulse_v1.9.1.zip), also in the repository root and attached to the [v1.9.1 GitHub release](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.1).

> v1.9.1 is the latest release. The earlier `braven-pulse.html` file is retained in the repository for history and is not the latest app.

## Main dashboard sections

- **Overview** — start here: select a name under **Start here** or select a number to filter the queue. The pie chart lifts an individual slice on hover or keyboard focus, shows a tooltip, and clicking a slice opens the Fellow Queue filtered to that group.
- **Fellow queue** — search and review Fellows, read the priority explanation, edit the suggested outreach message, and change the follow-up outcome to update the dashboard. Approving a message in this demo sends nothing.
- **Add check-in / Review profile** — add a sample check-in, review the profile, and save with follow-up.
- **Reports** — grouped, aggregate results; small groups are hidden.
- **Settings** — rules, staff exports, the weekly checklist, and the demo activity log.

## What's new in v1.9.1

See [`docs/RELEASE-1.9.1.md`](./docs/RELEASE-1.9.1.md). In brief: the pie chart is built from individual SVG slices, so hover or focus lifts only that slice; each slice has a tooltip and click-through to the Fellow Queue filter, with keyboard access, the legend intact, and reduced-motion support.

## How the numbers work

"Need follow-up" counts cases with no recorded follow-up or an unknown outcome. "Awaiting approval" counts outreach drafts waiting for staff review. Reports show grouped results and hide small groups.

## Repository structure

- `Braven_Pulse_v1.9.1.html` — latest (v1.9.1) standalone application.
- `Braven_Pulse_v1.9.1.zip` — packaged v1.9.1 release.
- `docs/RELEASE-1.9.1.md` — v1.9.1 release notes; earlier release notes are also in `docs/`.
- `assets/braven-logo-white.svg` — logo asset. `data/demo_fellows.csv` and `data/demo_fellows.json` — synthetic demo data. `src/core/engine.mjs` — reference engine. `tests/bravenPulse.test.mjs`, `tests/flow.mjs`, `tests/staticAudit.mjs` — checks; the flow and static-audit checks read the latest `Braven_Pulse_v1.9.1.html`. `package.json` — version 1.9.1 and check scripts.
- `braven-pulse.html` — earlier build, retained for history; not the latest release.

## Development

Run `npm run check` with Node.js 18 or later. The inline application and the reference engine in `src/` are covered by the checks in `tests/`.

## Boundaries

- Synthetic data only. Do not enter real Fellow, staff, credential, or other private data.
- Browser storage is local to the downloaded file and browser, and may differ between downloaded files. Export any work before resetting the demo.
- Approving outreach in this prototype sends nothing.
- Independent prototype, unaffiliated with Braven.
