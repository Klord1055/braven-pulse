# Braven Pulse System Guide

Current application: **Braven Pulse v2.2.0** (`Braven_Pulse_v2.2.0.html`)

## What it does

One page for staff: **Who needs help first.** Tap a name. See why. Do the next step.

The page carries a synthetic cohort of 100 practice Fellows: 8 named seeds plus 92 generated records, varied by goal, blocker, where they stand, next step, and due date. The cohort is deterministic, so every fresh load shows the same 100 people. This gives staff realistic trends and data to practice with, without any real student data.

## Plain trends

At the top of the same page, under **What is blocking people**:

- Total practice people, how many are overdue, due in the next 7 days, and done.
- **Top blockers** — the most common reasons people need help, with counts.
- **Top next steps** — the most common next actions, with counts.

Counts only. No charts and no separate reports page. Small groups stay hidden: any group under 5 people is never shown, so a trend can never single someone out. Done people do not count toward blockers or next steps.

## Each person

In eye-flow order:

- **Why** — one plain line.
- **Goal** — what they are aiming for.
- **The bar** — what good looks like.
- **Where they stand** — where they are now against the bar.
- **Next step** — one action, with a due date.
- **Send this** — a fixed message template. Not AI. Staff check it, edit it, approve or copy it. Approving sends nothing.
- **Done** — marks the person done; they move to the bottom. Undo brings them back.

Staff can search (name, why, goal, next step, blocker) and add a note (name, why, next step, due date). Search is the only filter. There are no other pages and no settings.

## List performance

The list renders 25 people at a time. A Showing count says how many of the matching people are on screen, and **Show more people** adds the next 25. Searching resets to the first 25 matches. This keeps the page fast with 100 people.

## What was removed in v2.1.0

Reports, group numbers, partner logging, settings, rules, export mappings, activity history, file import, campus picker, separate overview and check-in pages, outcome and priority labels, and chips. v2.2.0 adds back only plain trend counts on the one page, with groups under 5 hidden.

## Data boundary

Staff only. Synthetic practice records only: every record has a `DEMO-` ID and `is_synthetic=true`. Do not enter real Fellow, staff, credential, or other private data. State is stored locally in the browser under `braven-pulse-v2.2.0`. No network calls. No connection to Braven or any live student, email, SMS, or CRM system.

## Sorting

Neediest first: overdue due dates first, then due this week, then people with no internship, paused, or missing details. Done people go last.

## Versions

v2.2.0 is the newest and only live version; the site root redirects to it. Earlier releases remain downloadable. v1.9.1 is preserved unchanged and must not be edited.

## Checks

Run `npm run check`: core logic tests (100-person cohort, trends, small-group hiding, paging), static audit (one page, verb-first words, trends present, removed fluff absent, big buttons, responsive), and a flow test (first 25 of 100, trends, show more, search, add a note, plain errors).
