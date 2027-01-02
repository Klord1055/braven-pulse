# Braven Pulse

**Latest release: v2.0.0** — [Open Braven Pulse](https://klord1055.github.io/braven-pulse/) · [Direct v2.0.0 app](https://klord1055.github.io/braven-pulse/Braven_Pulse_v2.0.0.html) · [Download `Braven_Pulse_v2.0.0.html`](./Braven_Pulse_v2.0.0.html) · [Release notes](./docs/RELEASE-2.0.0.md)

Braven Pulse is a standalone staff workspace for reviewing check-ins, prioritizing follow-up, approving outreach drafts, recording outcomes, and viewing aggregate reports. The current build operates with synthetic data only and does not connect to Braven or any live student, email, SMS, or CRM system.

## Run v2.0.0

Download [`Braven_Pulse_v2.0.0.html`](./Braven_Pulse_v2.0.0.html) and open it in a modern browser. The interface, synthetic records, branding, fonts, and logic are embedded. No account, installation, server, or internet connection is required.

The packaged release is [`Braven_Pulse_v2.0.0.zip`](./Braven_Pulse_v2.0.0.zip).

## Documentation

- [Braven Pulse System Guide](./docs/BRAVEN_PULSE_SYSTEM_GUIDE.md) — every workspace section, data flow, connection, synthetic-data boundary, export, rule, and production requirement.
- [Data Model and API Reference](./docs/DATA_MODEL_AND_API.md)
- [Production Readiness Gaps](./docs/PRODUCTION_READINESS_GAPS.md)
- [v2.0.0 Release Notes](./docs/RELEASE-2.0.0.md)
- [v1.9.9 Release Notes](./docs/RELEASE-1.9.9.md)
- [v1.9.8 Release Notes](./docs/RELEASE-1.9.8.md)
- [v1.9.7 Release Notes](./docs/RELEASE-1.9.7.md)
- [v1.9.6 Release Notes](./docs/RELEASE-1.9.6.md)
- [v1.9.5 Release Notes](./docs/RELEASE-1.9.5.md)

## Workspace

- **Overview** — three plain numbers, one big button, and who needs help first.
- **Fellow queue** — find a person, read why they need help, check the fixed message template, approve or copy it, and record what happened. Approving sends nothing.
- **Add check-in** — example notes, typed notes, CSV import, extraction review, validation, and duplicate protection.
- **Reports** — group numbers only, with small groups hidden.
- **Settings** — follow-up rules, CSV exports, column mapping, and activity history.

## Version policy

v2.0.0 is the newest and only live version. The site root redirects to v2.0.0. Earlier releases remain downloadable for history: [v1.9.9](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.9), [v1.9.8](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.8), [v1.9.7](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.7), [v1.9.6](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.6), [v1.9.5](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.5), [v1.9.4](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.4), [v1.9.3](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.3), [v1.9.2](https://github.com/Klord1055/braven-pulse/releases/tag/v1.9.2), and preserved v1.9.1 files in this repository. v1.9.1 must not be edited.

## Development

Run `npm run check` with Node.js 18 or later. The checks cover the reference engine, static interface requirements, and the main intake-to-queue workflow.

## Data boundary

Synthetic data only. Do not enter real Fellow, staff, credential, or other private data. Workspace state is stored locally in the browser. Message drafts are fixed templates, not AI. Approving a draft does not send a message.
