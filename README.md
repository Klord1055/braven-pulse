# Braven Pulse

A standalone demo for staff who review Fellow check-ins, plan outreach and track outcomes. This independent prototype is unaffiliated with Braven. Use fictional records only.

## Open the dashboard

Download [braven-pulse.html](./braven-pulse.html) and open the saved file in a modern browser. Fonts, branding, demo records and logic are embedded. No account, installation or internet connection is required.

1. On **Overview**, select a name under **Start here** or select a number to filter the queue.
2. In **Fellow queue**, search for Maya. Review the priority explanation and edit the suggested message. Approval sends nothing. Change the follow-up outcome to update the dashboard.
3. Select **Add check-in** for Elena's sample. Choose **Review profile**, verify the 14 applications and zero introductions, then **Save & follow up**.
4. **Reports** shows grouped results and hides small groups. **Settings** contains rules, staff exports, the weekly checklist and the demo activity log.

## How the numbers work

Need follow-up counts cases with no recorded follow-up or an unknown outcome. Awaiting approval counts open, pending drafts that allow outreach. The groups overlap. Completed this week counts closed cases and secured internships recorded since Monday, using the device's local calendar. Follow-up bars summarize current outcomes across the selected campus. A fresh demo starts with five cases to start, two in progress and one completed.

## Development

Run `npm run check` with Node.js 18 or later. The inline application and the reference engine in `src/core` are maintained separately. The tests cover the engine, static HTML, five rendered views and simulated UI actions. They do not measure browser layout or accessibility conformance. Sample import fixtures live in `data`. The dashboard adds fictional outcome states to fresh sessions.

## Boundaries

Browser storage is local and may differ between downloaded files. Export any work before resetting the demo. No real student information, authentication, live messaging, CRM connection or production database is supported. Braven branding belongs to its owner. Inter is distributed under the SIL Open Font License included in the HTML.
