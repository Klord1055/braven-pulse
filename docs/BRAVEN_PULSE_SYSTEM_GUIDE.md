# Braven Pulse System Guide

Current application: **Braven Pulse v2.3.0** (`Braven_Pulse_v2.3.0.html`)

Staff workspace for synthetic practice records only. Four pages: **Overview, Fellows, Outcomes, Administration**. Administration is secondary. There is no separate check-in, intervention, approval, or reports dashboard.

## Overview
Total Fellows, Need support, Making progress, Opportunities secured, Follow-ups due, Needs attention, Upcoming actions (Fellow, action, owner, due), Common barriers, No recent engagement, Recent changes. Small barrier groups under 5 stay hidden.

## Fellows
Directory table with search by name, ID, major, cohort, career area, status, or stage. Status tabs: All Fellows, Needs support, Making progress. Show filter also includes Opportunity secured and Follow-ups due. Cohort, campus, and journey-stage filters; sort by needs first, name, latest activity, next action due, or graduation. Saved filters persist in the browser. List shows 25 at a time with Show more. Download shown Fellows exports only the current filtered synthetic records with fixed columns.

Profile, in order: plain status, where they are now, journey stage (Exploring, Preparing, Applying, Interviewing, Opportunity secured, Career progression), goal, barrier, help given, applications/interviews/warm introductions, engagement (last interaction, response, sessions attended/missed, mentorship, coaching, follow-up completion), next action table (owner, action, due, completed), recent activity, fixed message template, update progress, staff status change with required reason.

Actions: Record check-in, Schedule follow-up with owner and due date, Mark next action complete, Schedule meeting, Record offer, Approve/Copy message. Approving sends nothing. Drafts are fixed templates, not AI. Every case is draftable; there is no safety drafting block.

Check-in extraction fills fields by matching words in the note. It is not AI. Staff check every field before saving. Duplicate records are held for staff choice; blank fields do not erase saved values.

## Outcomes
Period and denominator are stated on the page. Actual outcomes: internships secured, job offers, interviewing, making progress. Career progress, common barriers, engagement, cohort/campus and career-area comparisons with small groups under 5 hidden. Support provided is staff activity, kept separate from outcomes: approving a message does not mean a Fellow was contacted. After-support counts show sequence only and do not prove support caused a result.

## Administration
Follow-up rules with sensible defaults, synthetic CSV import/export with fixed columns, employer partner logging, access/data-quality/retention/privacy notes, history download/clear, start over. No export column mapping. CSV rows require `is_synthetic=true` and a `DEMO-` ID.

## Data boundary and prototype limits
100 synthetic Fellows (8 named seeds including Casey L. plus 92 generated), all `DEMO-` IDs and `is_synthetic=true`. Do not enter real Fellow data. State is stored locally in the browser; refresh keeps saved records, rules, partner requests, saved filters, and history. There is no login, permission system, shared database, email, SMS, CRM, or Braven connection. Shared staff use needs a secure backend, authentication, role permissions, privacy review, and audit controls. Synthetic results are practice data, not Braven results.

## Design
Quiet enterprise operations UI: white/light grey, deep navy, restrained blue, charcoal text, thin dividers, flat bordered cards, simple buttons, clean tables, consistent spacing and alignment, identical 40px avatar circles, responsive stacking for desktop, tablet, and mobile. No welcome banners, marketing copy, decorative charts, chatbot, predictive scoring, gamification, or leaderboards.

## Versions
v2.3.0 is the newest local build. v1.9.7 is archived unchanged as the structure/functionality source. v1.9.1 is preserved unchanged and must not be edited. Earlier releases remain downloadable.

## Checks
Run `npm run check`: core logic, static audit, and flow behavior tests (nav, search, profile, check-in save, schedule/complete, progress metrics, outcomes aggregate, campus filter, export selected, persistence, privacy text, responsive breakpoints).
