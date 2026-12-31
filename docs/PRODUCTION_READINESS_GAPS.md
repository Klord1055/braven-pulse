# Production Readiness Gaps & Security Roadmap — current for Braven Pulse v1.9.1 (latest app: [`Braven_Pulse_v1.9.1.html`](../Braven_Pulse_v1.9.1.html))

**Important Disclosure**: Braven Pulse is an **independent local prototype** running on **synthetic demo data only**. It is **not** FERPA-certified, does **not** connect to Braven's Salesforce or Canvas instances, and does **not** enforce server-side access control.

Before any real Fellow data is entered, Braven IT, Legal, and Data teams would need to complete the following production controls:

| Area | Current Prototype State | Production Requirement |
| :--- | :--- | :--- |
| **Authentication & SSO** | None (single local browser session). | Institutional SSO (Okta / Google Workspace / SAML 2.0) with MFA enforced. |
| **Role-Based Access Control (RBAC)** | UI-level view separation (Staff vs. Employer/Campus Aggregate). | Server-side RBAC enforcing distinct API scopes so employer/campus accounts physically cannot query Fellow-level tables or raw notes. |
| **Data Persistence & Encryption** | Browser `localStorage` (unencrypted, device-local, resettable). | Managed relational database (e.g., PostgreSQL) with TLS 1.3 in transit, AES-256 encryption at rest, automated backups, and strict retention policies. |
| **FERPA & Legal Governance** | No student records stored; synthetic data only. | Formal FERPA compliance review, signed Data Processing Agreement (DPA), institutional privacy notice, and student consent review. |
| **Audit Logging** | Mutable local demo activity log (`localStorage`). | Append-only, server-side tamper-evident audit log capturing actor ID, timestamp, record access, staff overrides, and export events. |
| **Crisis / Safety Escalation** | Flags keywords for `Human Review Required` in UI. | Integration with Braven's official student crisis escalation SOP, designated staff on-call routing, and SLA tracking. |
| **CRM / LMS Integration** | Manual CSV import/export with custom column mapping. | Approved Salesforce Connected App (scoped OAuth, sandbox-tested) and read-only Canvas data feed only after workflow value is validated via CSV. |
| **Outreach Delivery** | Copy-to-clipboard draft + manual logging (zero automated sends). | Keep human-in-the-loop approval; optionally integrate approved email/SMS service only with verified opt-in consent and carrier compliance. |
| **AI / LLM Extraction (Optional)** | Deterministic local parser (zero API keys, zero data egress). | If LLM-assisted note parsing is later desired, deploy behind a server-side proxy using a zero-data-retention (ZDR) enterprise agreement with PII redaction tests. |


## Phase 2 status update (2026-12-31)

The demo now has complementary suppression at the dimension level, a minimum suppression threshold of five, conflict-aware internship parsing, grounded outreach drafts, and a synthetic-only CSV import guard. These are prototype safeguards only.

Still required before any real institutional data:
- Braven authorization and a defined data controller / processor relationship.
- Approved data inventory, lawful purpose, retention schedule, deletion process and DPA.
- Server-side authentication, role-based access, least-privilege authorization and secure session management.
- Server-side aggregate computation and access enforcement; do not trust browser-only privacy controls.
- Privacy review for differencing, repeated queries, overlapping cohorts, and external auxiliary information.
- Encryption in transit and at rest, secrets management, backups, monitoring and incident response.
- Independent security and accessibility assessments.
- Staff validation of prioritization rules and safety escalation procedures.
- Approved integration credentials, sandbox and field mapping before Salesforce/Canvas integration.
- Data quality, correction, export and deletion workflows tested with approved synthetic test data.

No production deployment or institutional integration is included in version 1.9.1.
