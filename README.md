# Braven Pulse

**Latest release: v1.9.3** — [Open the live app](https://klord1055.github.io/braven-pulse/) · [Direct v1.9.3 app](https://klord1055.github.io/braven-pulse/Braven_Pulse_v1.9.3.html) · [Download the latest app: `Braven_Pulse_v1.9.3.html`](./Braven_Pulse_v1.9.3.html) · [GitHub release v1.9.3](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.3)

v1.9.3 is the only version presented as the live/latest app. The site root opens v1.9.3. Previous releases remain available to download from this repository and from [GitHub Releases](https://github.com/Klord1055/braven-pulse/releases); they are not the live/latest version.

Braven Pulse is a standalone, offline dashboard demo for staff who review Fellow check-ins, plan outreach, and track aggregate program signals. It runs from one HTML file, needs no server or account, and uses synthetic demo data only. This is an independent prototype concept and is not affiliated with Braven.

## Who it is for

- Staff reviewing Fellow check-ins and deciding who needs follow-up first.
- Staff planning and reviewing outreach before anything is sent.
- Anyone evaluating the prototype workflow with synthetic demo data.

## What it does

- **Today:** a review queue with a "Start here" focus, a compact support-mix donut, and check-in completion by group.
- **Intake:** import a Fellow check-in CSV (or use the built-in synthetic demo set), validate the fields, and review priority, owner, and due date.
- **Outreach:** review a send queue and prepare an approved message; export the queue to CSV.
- **Insights:** aggregate counts by cohort, campus, check-in type, and theme, with a copyable aggregate summary.
- **Help:** a plain-language guide to the workflow, privacy, and demo data.

## Privacy and safety

- Offline and browser-only: no server, no account, no network calls, and no telemetry.
- Synthetic demo data only. Do not load real Fellow records into this prototype.
- Exports stay in the browser and are not sent anywhere automatically.
- This prototype is not affiliated with Braven and makes no clinical or eligibility decisions.

## Use the latest release (v1.9.3)

1. Open the live app: https://klord1055.github.io/braven-pulse/ (the root opens v1.9.3), or open it directly: https://klord1055.github.io/braven-pulse/Braven_Pulse_v1.9.3.html
2. Or download `Braven_Pulse_v1.9.3.html` from the repository root, or download the HTML or ZIP from the [v1.9.3 GitHub release](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.3), and open the HTML file in a modern browser.
3. Load the synthetic demo data or import a check-in CSV that matches the expected fields.

## Previous releases (downloadable, not live/latest)

Previous versions are preserved for download only:

- v1.9.2: [`Braven_Pulse_v1.9.2.html`](./Braven_Pulse_v1.9.2.html) · [`Braven_Pulse_v1.9.2.zip`](./Braven_Pulse_v1.9.2.zip) · [GitHub release v1.9.2](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.2) · [Release notes](./docs/RELEASE-1.9.2.md)
- v1.9.1: [`Braven_Pulse_v1.9.1.html`](./Braven_Pulse_v1.9.1.html) · [`Braven_Pulse_v1.9.1.zip`](./Braven_Pulse_v1.9.1.zip) · [GitHub release v1.9.1](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.1) · [Release notes](./docs/RELEASE-1.9.1.md)
- Earlier history: [all releases](https://github.com/Klord1055/braven-pulse/releases)

## Repository structure

- `index.html` — site root; opens the latest live app, `Braven_Pulse_v1.9.3.html`.
- `Braven_Pulse_v1.9.3.html` — the latest standalone, offline app (single file).
- `Braven_Pulse_v1.9.2.html`, `Braven_Pulse_v1.9.2.zip`, `Braven_Pulse_v1.9.1.html`, `Braven_Pulse_v1.9.1.zip` — previous downloadable releases, preserved in the repository root.
- `braven-pulse.html` — earlier standalone build kept in the repository.
- `src/` — modular source used to build the standalone app.
- `assets/`, `data/` — supporting assets and synthetic demo data.
- `docs/` — release notes and supporting documentation.
- `tests/` — automated checks.
- `package.json` — project metadata and test scripts.

## Development checks

```bash
npm test
npm run check
```

## License

MIT. See the repository license information in `package.json`.
