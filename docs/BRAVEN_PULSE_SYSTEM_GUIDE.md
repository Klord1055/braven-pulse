# Braven Pulse System Guide

Current application: **Braven Pulse v2.5.0** (`Braven_Pulse_v2.5.0.html`)

Staff workspace for synthetic practice records only. Four pages: **Overview, Fellows, Outcomes, Administration**. Administration is secondary. There is no separate check-in, intervention, approval, or reports dashboard.

## Overview
Counts only at the top: total Fellows, Need support, Making progress, Opportunities secured, Follow-ups due. Then Needs attention and Upcoming actions (Fellow, action, owner, due). Barriers and recent changes live in Outcomes and profile history, not duplicated here. Overview always covers all Fellows; the campus filter lives in Fellows and Outcomes.

## Fellows
Directory table with search by name, major, cohort, career area, status, or stage. Status tabs: All Fellows, Needs support, Making progress, Opportunity secured, Follow-ups due. There is no duplicate Show dropdown. Campus, cohort, and journey-stage filters; sort by needs first, name, latest activity, next action due, or graduation. Saved filters stay collapsed until opened and persist in the browser. List shows 25 at a time with Show more Fellows. Exports are only in Administration.

Profile, in order: plain status, Why, what is in the way, journey stage (Exploring, Preparing, Applying, Interviewing, Opportunity secured, Career progression), one Facts and progress table (goal, help given, campus, cohort, career area, internship, stage, last check-in, applications, interviews, warm introductions, engagement), then Next action. Message review, save progress, and staff status change all live inside Next action. Review status reads Waiting for review, Message reviewed, or Needs changes. Reviewing sends nothing. Drafts are fixed templates, not AI. Every case is draftable; there is no safety drafting block.

Actions: Record check-in, Save follow-up with owner and due date, Mark next action complete, Schedule meeting, Record offer, Review message, Copy message. Status, journey, internship, follow-up, review, and completion are derived from one record by normalization, so they cannot conflict.

Check-in extraction fills fields by matching words in the note. It is not AI. Staff check every field before saving. Possible duplicates are held for staff choice; blank fields do not erase saved values. Internal record references are not shown to staff.

## Outcomes
Campus filter here and in Fellows only. Period and denominator are stated on the page. Actual outcomes: internships secured, job offers, interviewing, making progress. Combined sections: Progress and barriers (career progress, common barriers, career areas), Engagement and support, and Cohort and campus, with small groups under 5 hidden. Support provided is staff activity, kept separate from outcomes: reviewing a message does not mean a Fellow was contacted. After-support counts show sequence only and do not prove support caused a result.

## Administration
The only place to export: Download Fellow records (CSV) for all synthetic records, plus one Download CSV template button. Synthetic CSV import with plain duplicate handling. Advanced follow-up timing stays collapsed with plain labels. Full history with download/clear lives here; profile recent activity stays in the profile. Start over asks first. There is no employer-partner logging and no export column mapping. Only synthetic practice records are accepted on import.

Prototype warning: Administration has no accounts or permission controls. That section is a warning, not a real access control.

## Data boundary and prototype limits
100 synthetic Fellows (8 named seeds including Casey L. plus 92 generated). Do not enter real Fellow data. State is stored locally in the browser; refresh keeps saved records, timing, saved filters, and history. There is no login, permission system, shared database, email, SMS, CRM, or Braven connection. Shared staff use needs a secure backend, authentication, role permissions, privacy review, and audit controls. Synthetic results are practice data, not Braven results.

## Design
v1.9.7 look kept: dark navy sidebar, red accent, paper background, rounded shadowed cards, purple-tint avatars. Aligned spacing from v1.9.9: search/Show/Sort grid, identical 40px avatar circles including Casey, responsive stacking for desktop, tablet, and mobile. No blue enterprise redesign, welcome banners, marketing copy, decorative charts, chatbot, predictive scoring, gamification, or leaderboards. The synthetic banner carries no version number.

## Versions
v2.5.0 is the newest local build. v1.9.7 is archived unchanged as the structure/functionality source. v1.9.1 is preserved unchanged and must not be edited. Earlier releases remain downloadable.

## Checks
Run `npm run check`: core logic, static audit, and flow behavior tests (nav, search, profile, check-in save, schedule/complete, progress metrics, outcomes aggregate, campus filter, Administration export, persistence, privacy text, responsive breakpoints, one-source normalization).
