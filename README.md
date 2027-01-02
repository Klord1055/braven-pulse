# Braven Pulse

**Latest release: v2.3.0** — [Open Braven Pulse](https://klord1055.github.io/braven-pulse/) · [Direct v2.3.0 app](https://klord1055.github.io/braven-pulse/Braven_Pulse_v2.3.0.html) · [Download `Braven_Pulse_v2.3.0.html`](./Braven_Pulse_v2.3.0.html) · [Release notes](./docs/RELEASE-2.3.0.md)

Staff workspace with four pages: **Overview, Fellows, Outcomes, Administration**. Overview shows who needs support and upcoming actions. Fellows is the directory and profile workspace. Outcomes separates actual results from staff activity. Administration holds data, configuration, and history.

100 synthetic practice Fellows. Plain statuses: Needs support, Making progress, Opportunity secured. Journey stages from Exploring to Career progression. Record check-ins, schedule follow-ups with owner and due date, update progress, and approve or copy fixed template messages. Approving sends nothing; drafts are not AI.

## Run v2.3.0
Download [`Braven_Pulse_v2.3.0.html`](./Braven_Pulse_v2.3.0.html) and open it in a modern browser. No account, installation, server, or internet connection is required. The packaged release is [`Braven_Pulse_v2.3.0.zip`](./Braven_Pulse_v2.3.0.zip).

## Documentation
- [Braven Pulse System Guide](./docs/BRAVEN_PULSE_SYSTEM_GUIDE.md)
- [v2.3.0 Release Notes](./docs/RELEASE-2.3.0.md)
- [v1.9.7 Release Notes](./docs/RELEASE-1.9.7.md)

## Version policy
v2.3.0 is the newest version; the site root redirects to it. v1.9.7 is archived unchanged. Earlier releases remain downloadable, and preserved v1.9.1 files must not be edited.

## Development
Run `npm run check` with Node.js 18 or later.

## Data boundary
Staff only. Synthetic practice records only (`DEMO-` IDs, `is_synthetic=true`). Do not enter real Fellow, staff, credential, or other private data. State is stored locally in the browser. No login, permissions, shared database, or connection to Braven or any live student, email, SMS, or CRM system. Shared staff use needs a secure backend and institutional approval.
