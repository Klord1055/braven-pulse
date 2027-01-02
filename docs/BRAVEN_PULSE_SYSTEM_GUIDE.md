# Braven Pulse System Guide

Current application: **Braven Pulse v1.9.9** (`Braven_Pulse_v1.9.9.html`)

## Purpose and operating boundary

Braven Pulse is a staff workspace for reviewing Fellow check-ins, deciding who needs follow-up, preparing outreach for human approval, recording outcomes, and viewing privacy-protected group results. The interface behaves like an operational workspace: navigation, queues, records, drafts, reports, rules, exports, and activity history all respond to the current data.

All records in this build are **synthetic**. Names, IDs, notes, outcomes, partner requests, and activity events are fictional test data. The application does not connect to Braven, Salesforce, a student information system, email, SMS, or any other live service. Approving or copying a draft does not send a message. Partner requests are stored only in the browser workspace. Exports are files generated locally by the browser.

Do not enter real Fellow, staff, credential, or other private data into this build.

## System map

```text
Example note, typed note, or CSV
              |
              v
      Intake extraction
              |
              v
   Staff review and validation
              |
       duplicate check
              |
              v
        Fellow records  <---- follow-up rules
          |       |                 |
          |       +---- priority evaluation
          |                         |
          v                         v
   Overview metrics          Fellow queue
          |                         |
          +---- filtered queue -----+
                                    |
                         draft, approval, outcome
                                    |
                                    v
                         updated Fellow record
                                    |
                    +---------------+---------------+
                    |                               |
                    v                               v
             Reports (aggregate)              Staff CSV export

Partner request -> browser workspace -> aggregate partner count/report
Every material action -> activity log -> browser storage
```

The standalone HTML file contains the interface, embedded branding and fonts, synthetic seed records, application state, and the domain logic. `src/core/engine.mjs` is the reference implementation used by automated tests. The inline application logic and reference engine implement the same core behavior.

## Global workspace controls

### Navigation

The left navigation contains five work areas:

1. **Overview** (`home`)
2. **Fellow queue** (`queue`)
3. **Add check-in** (`intake`)
4. **Reports** (`aggregate`)
5. **Settings** (`runbook`)

The queue badge shows the number of urgent cases. Selecting a navigation item changes the active view without reloading the page. The top bar heading follows the active view.

### Campus filter

The campus selector filters the records used by Overview, Fellow queue, and Reports. `All campuses` uses every record. A specific campus restricts calculations and lists to that campus. Intake and Settings remain available regardless of the selected campus.

### Reset data

**Reset data** opens a confirmation dialog. Confirming restores the eight synthetic seed Fellows, default follow-up rules, default CSV column mapping, an empty partner-request list, and the initial activity event. It also clears saved browser state for the workspace. Export anything needed before resetting.

### Persistence

The workspace saves Fellow records, rules, CSV mapping, partner requests, and up to 100 activity events in browser `localStorage` under `braven_pulse_demo_state_v1`. Reloading the same file in the same browser restores those values. A different browser, device, downloaded copy, or cleared browser storage can produce a separate workspace. There is no account, synchronization, server database, or shared multi-user state.

## Overview

Overview is the simple first screen: three plain numbers (Need follow-up, Waiting for staff OK, Done this week), one big **Open Fellow queue** button, and **Who needs help first**. The old donut chart was removed from Overview in v1.9.8; group breakdowns live in Reports.

### Metric cards

- **Need follow-up:** Fellows whose stage is not completed and who have no recorded follow-up outcome.
- **Awaiting approval:** Fellows with an outreach draft in `pending` approval status.
- **Completed this week:** Fellows marked completed or placed since Monday, based on the completion timestamp recorded by the workspace.

Selecting a metric opens the Fellow queue with the corresponding scope applied.

### Fellow outcomes chart

The donut chart classifies Fellows into:

- **Need follow-up**
- **In progress**
- **Completed**

The center number is the number of classified Fellows. Each legend row shows the count and percentage. Hovering or focusing a chart slice emphasizes it and displays its label. Selecting a slice or legend row opens the Fellow queue filtered to that outcome group.

The v1.9.3 spacing correction is retained in v1.9.7: on wide cards, the donut and legend form one compact centered group; counts and percentages stay aligned; tablet layouts shrink the tracks; mobile layouts stack.

### Priority follow-ups

The table lists up to six incomplete cases in priority order. Each row shows the Fellow, the main reason for follow-up, the priority tier, and an action button. Selecting a row action opens that Fellow in the queue. **Open Fellow queue** opens the unscoped staff queue. This is a staff workspace only; there is no fellow-facing view.

Overview does not own separate Fellow data. Every number and row is recalculated from the same records used by the queue and Reports, so intake saves, approvals, outcome changes, rule changes, imports, and resets are reflected immediately.

## Fellow queue

The queue is the casework screen.

### Finding and filtering cases

Staff can search by Fellow name or ID and filter by priority tier and follow-up status. Overview metric, chart, and priority-row selections also set queue scope. The list shows matching Fellows with priority labels. Selecting a Fellow loads the full case panel without leaving the queue.

Search and filters affect only which records are displayed. They do not modify records or aggregate totals outside the queue.

### Case summary and priority explanation

The case panel shows the Fellow's name, major, class year, ID, campus, cohort, career community, internship status, warm introductions, cold applications, blockers, source note, and last touchpoint when available.

**Why follow up?** displays the first reason produced by the priority engine. The engine evaluates explicit facts only. Unknown counts remain unknown and are not treated as zero.

Priority tiers, from highest to lowest, are:

1. **Human Review Required**
2. **Urgent Support**
3. **Watchlist**
4. **Routine Follow-Up**
5. **Ready for Next Step**

A possible personal stability or safety concern routes the case to Human Review Required and suppresses automated outreach drafting. The system does not diagnose a condition. Staff handle that case directly.

### Draft message to Fellow and staff approval

For eligible cases, Braven Pulse prepares a short outreach draft from confirmed facts in the record. Staff can edit the draft. Editing an approved draft returns its approval status to pending, preventing an earlier approval from silently covering changed text.

Available actions depend on case state:

- **Approve draft:** marks the current text approved and records the event.
- **Reject:** marks the draft rejected so it can be revised.
- **Copy text:** copies the current draft to the clipboard for use in an approved external channel. Braven Pulse itself sends nothing.
- **Reset Draft:** restores the generated draft and clears the local edit.

Approval status feeds Overview's awaiting-approval count, Reports' approved-draft count, staff CSV export, and the activity log.

### Follow-up outcome

Staff record outcomes such as contacted, replied, referred, internship lead, interview, internship secured, closed, or unknown. Outcome changes update the Fellow record, Overview classification, priority table, Reports distributions, exports, and activity history.

Completed or placed outcomes remove the Fellow from active priority work and contribute to the completed group. Changing the outcome back to an active state reopens the case in Overview and the queue.

### Priority override

Staff can apply a priority override with a reason. The override changes the displayed and operational tier while preserving the underlying computed evaluation for auditability. Overrides affect queue ordering, filters, Overview priority presentation, and exported priority tier.

## Add check-in

Add check-in converts a note or CSV row into a structured Fellow record after staff review.

### Example, typed note, and CSV entry

Staff can:

- choose one of four synthetic example notes;
- start blank and type or paste a synthetic check-in note;
- import a synthetic CSV file.

Example notes cover internship search, missing details, many applications, and staff review. They are test inputs, not records of real people.

### Extraction

**Review profile** parses explicit facts from the note, including name, graduation year, major or career community, internship status, warm introductions, cold applications, dates, blockers, and possible safety concerns. The parser preserves evidence spans and identifies missing information and contradictions.

The parser does not invent missing facts. If a count is not stated, it remains blank or unknown rather than becoming zero. Contradictory statements, such as secured and not secured, are flagged for staff review.

### Profile review and validation

The review form exposes the extracted fields for correction before saving. Required fields are marked. Validation checks IDs, names, dates, counts, and allowed status values. Errors must be corrected before the record can be saved.

The review also shows what the note says, the original note, and questions to ask next when information is missing.

### Duplicate protection

Before saving, the system checks for an exact Fellow ID match and for a normalized name-plus-cohort match. A possible duplicate is never silently merged. Staff choose either:

- **Update Existing Record**, or
- **Save with New Unique ID**.

CSV import applies the same duplicate logic across existing records and rows in the import batch. Duplicate rows are reported and skipped unless handled through the intake review flow.

### Saving

**Save & follow up** validates the profile, assigns or confirms the synthetic ID, evaluates priority, adds or updates the Fellow record, writes an activity event, saves browser state, and opens the Fellow in the queue. The new record immediately affects Overview, Reports, search, filters, and exports.

### CSV import contract

CSV import requires `fellow_id` and `preferred_name` headers. Supported fields include campus, cohort, graduation year, major, career community, internship status, warm introductions, cold applications, last touchpoint date, blockers, source note, follow-up status, approval status, safety flag, and `is_synthetic`.

Imported rows must have `is_synthetic=true` and a `DEMO-` ID. This is a hard synthetic-data guard for this build. Malformed rows are isolated in the import report; valid rows can still be imported. Quoted commas are supported.

## Reports

Reports converts the currently filtered Fellow records into aggregate views. It does not provide drill-down to individual Fellows.

### Campus / Cohort Leadership View

This view shows:

- total Fellows;
- approved drafts;
- active or completed follow-ups;
- partner introduction conversations;
- internship pipeline distribution;
- career community breakdown;
- common blocker categories, excluding sensitive topics;
- campus counts;
- cohort counts.

### Employer Partner View

This view shows aggregate talent-pool counts by career community and a form for logging a warm-introduction conversation request. The form records partner organization, target career community, and conversation focus. Logged requests appear in the workspace and increase the aggregate partner-request count. No Fellow names are revealed, no students are selected, and no introduction is sent.

### Small-cell suppression

Reports use allowlisted aggregate fields only. Names, IDs, contact details, raw notes, evidence, and individual flags are excluded.

The default minimum group size is five. If any positive cell in a breakdown dimension is below the configured minimum, the entire dimension is suppressed. This complementary suppression reduces the ability to reconstruct a small group by subtracting visible groups from a total. Suppressed values display as suppressed rather than as exact counts.

Staff can adjust the small-cell minimum in Reports or Settings, subject to the enforced minimum of five. Changing it recalculates suppression immediately.

### Group report download

**Download group report** generates an aggregate CSV locally. It contains dimension, group label, display value, and suppression flag. It does not contain individual Fellow records.

## Settings

Settings contains follow-up rules, export controls, and activity history.

### Follow-up rules

Configurable values are:

- **Urgent Max Graduation Year:** latest graduation year treated as urgent when the Fellow has no internship secured and no warm introductions.
- **Cold-Apps Watchlist Threshold:** cold-application count that contributes to watchlist evaluation when progress is absent.
- **Stale Touchpoint Days:** number of days after the last touchpoint before a case is treated as stale.
- **Small-Cell Suppression Min:** minimum positive group size for aggregate reporting, with a floor of five.

**Apply Rules Live** saves the values and immediately re-evaluates queue priorities, Overview ordering, and Reports suppression. **Restore Defaults** returns to graduation year 2027, 10 cold applications, 30 stale days, and minimum group size five.

These are workspace rules for synthetic operation. They are not presented as official Braven policy.

### Exports

Staff can rename export headers before downloading. The mapping connects internal fields to spreadsheet or CRM-style column names. Supported mapped fields include campus, cohort, graduation year, major, career community, internship status, warm introductions, cold applications, last touchpoint, blockers, priority tier, follow-up status, and approval status.

Export actions:

- **Download Staff CSV:** operational synthetic records for review or import into another test system.
- **Blank CSV Template:** header-only file for preparing synthetic imports.
- **Anonymized Aggregate CSV:** suppressed group-level report with no individual records.

CSV generation escapes commas, quotes, and line breaks. Formula-like cell values are neutralized so spreadsheet applications do not execute them as formulas.

### Activity Log

The activity log records material workspace events, including seed loading, profile creation, CSV import, draft approval, outcome changes, rule changes, exports, partner requests, and resets. Each event contains a timestamp, actor, action, target ID, and detail.

The log is stored in browser storage and capped at 100 saved events. **Clear Log** removes the visible history from the workspace. It is an operational history for this synthetic build, not a tamper-evident audit system.

## Data model

### Fellow record

| Field | Meaning |
| --- | --- |
| `fellow_id` | Synthetic identifier, normally `DEMO-####` |
| `preferred_name` | Synthetic display name |
| `campus` | Campus grouping used by the global filter and Reports |
| `cohort` | Cohort grouping used by duplicate checks and Reports |
| `graduation_year` | Expected graduation year or unknown |
| `major` | Field of study |
| `career_community` | Finance, Technology, Healthcare, Business & Operations, Public Policy & Law, Education & Nonprofit, or Unknown |
| `internship_status` | Secured, interviewing, searching, none, or unknown |
| `warm_intros_count` | Explicit count or unknown |
| `cold_applications_count` | Explicit count or unknown |
| `last_touchpoint_date` | Most recent recorded contact date |
| `blockers` | Explicit support needs or obstacles |
| `source_note` | Original synthetic check-in note |
| `follow_up_status` | Current outreach or placement outcome |
| `approval_status` | Pending, approved, or rejected draft state |
| `approved_message` | Current approved or edited draft text |
| `override_tier` | Optional staff-selected priority tier |
| `override_reason` | Reason for the override |
| `possible_safety_concern` | Routes case to human review and suppresses automated drafting |
| `is_synthetic` | Required synthetic-data marker |
| `last_updated` | Record update timestamp |
| `completedAt` | Completion timestamp when applicable |

### Workspace state

| State | Used by |
| --- | --- |
| `fellows` | Overview, queue, intake duplicate checks, Reports, exports |
| `rules` | Priority evaluation and aggregate suppression |
| `csvMapping` | Staff CSV and template exports |
| `partnerRequests` | Employer Partner View and aggregate partner count |
| `activityLog` | Settings history |
| `campusFilter` | Overview, queue, and Reports record scope |
| `selectedFellowId` | Queue case panel |
| `queueTierFilter`, `queueStatusFilter` | Queue list |
| `aggregateMode` | Campus or partner Reports view |
| `intakeDraft` | Add check-in form and extraction review |
| `draftMessageEdits` | Queue draft editing and approval reset |

## Priority engine

The engine combines explicit record facts with current rules:

- safety concern -> Human Review Required;
- near-graduation, no internship, and zero warm introductions -> urgent evaluation;
- high cold applications without progress -> watchlist evaluation;
- stale touchpoint -> increased follow-up need;
- interviewing, referred, lead, secured, or completed states -> next-step or completion handling;
- unknown facts -> missing-information prompts, not negative assumptions.

The engine returns a tier, rank, reasons, missing questions, computed tier, override state, and whether automated drafting must be suppressed. The queue uses the tier and reasons; Overview uses rank and stage; exports use the operational tier; Reports use outcomes and aggregate categories rather than exposing individual priority reasons.

## Synthetic data flow

1. The workspace starts with eight synthetic Fellows covering urgent, watchlist, interviewing, routine, human-review, and completed states.
2. Example notes and CSV fixtures add synthetic records through the same validation path as typed notes.
3. Every save updates one shared Fellow collection.
4. Overview and queue derive operational views from that collection.
5. Draft approval and outcome changes write back to the selected Fellow.
6. Reports derive suppressed aggregates from the filtered collection.
7. Exports serialize either operational synthetic records or aggregate-only rows.
8. Activity events record each material change.
9. Browser storage persists the synthetic workspace between reloads.
10. Reset returns the entire system to the seed state.

## Connections and non-connections

| Area | Connection in this build |
| --- | --- |
| Overview to queue | Metric, chart, legend, and priority selections open filtered cases |
| Intake to queue | Saved check-in opens the Fellow case |
| Queue to Overview | Approval and outcome changes recalculate metrics and chart |
| Queue to Reports | Outcomes and approvals change aggregate distributions |
| Settings rules to queue | Rule changes immediately re-evaluate priorities |
| Settings rules to Reports | Small-cell minimum immediately changes suppression |
| Partner form to Reports | Logged request changes partner count and list |
| Exports | Browser-generated CSV downloads |
| Activity log | Receives events from intake, queue, Reports, partner form, Settings, and reset |
| Email or SMS | Not connected; copy is manual |
| Salesforce or CRM | Not connected; CSV is the transfer mechanism |
| Braven systems | Not connected |
| Server or database | None; browser storage only |
| Accounts and permissions | None in this synthetic build |

## Production requirements before real data

The clean operational interface does not make this build production-ready for real student data. Before any real-data use, the system would need institutional authorization, privacy and legal review, authenticated role-based access, server-side authorization, encrypted database storage, retention and deletion controls, tamper-evident audit logging, approved integrations, accessibility testing with real users, and operational support procedures.

Until those controls exist and are approved, Braven Pulse v1.9.9 remains a synthetic-data staff workspace.

## v1.9.7 usability corrections

A staff usability pass marked v1.9.6 at 7.0/10 and v1.9.7 fixes all 38 marks: CSV template includes `is_synthetic` with an example row and a template download beside Import; a persistent synthetic-only staff banner and note warning; suppressed report groups use empty hatched bars with scope/reason text; partner requests are staff-logged operational records with an exact count, edit, and confirmed delete, and nothing is sent; queue context is preserved with scope/campus chips; outcome changes offer Undo; draft copy/reset/reject safeguards; duplicate diffs preserve nonblank existing values and CSV duplicates can update, save with a new ID, or download skipped rows; intake starts blank with examples labeled; all 15 export mappings are editable with scope stated; settings ranges are validated; Activity Log uses plain labels and local times with confirmed clear and download; Overview, queue labels/facts, staff vocabulary, intake plain language, mobile labeled navigation and stacked priority cards, readability/touch targets, persistent error toasts, reset focus containment, and reduced-motion scrolling were corrected.

## v1.9.9 spacing, responsive layout, and eye flow

v1.9.9 keeps the lean v1.9.8 screens and puts every view on one spacing scale: 4, 8, 12, 16, 24, 32, and 48 pixels. Cards use 24px padding on wide screens and 16px when narrow. Separate groups sit 24px apart; related items inside a group sit 8-16px apart. Buttons, inputs, selects, and disclosure rows are at least 52px tall; the main action is 64px. Person avatar circles are all exactly 40px with centered initials, including Casey L.

Eye flow starts at the top-left heading, moves to one supporting line, then down one aligned column to the main action. Related controls are grouped inside the same card. Overview reads heading, three numbers, Open Fellow queue, then Who needs help first. Fellow queue reads find, list, then case; search, Show, Sort by, Priority, and Outcome share one alignment grid with the same word edge, control edges, and 52px height. Add check-in reads note, review, then guide. Reports and Settings use equal aligned cards instead of competing blocks.

The layout changes with screen width instead of squeezing. Queue and intake stack at 1100px. The sidebar becomes a labeled top navigation at 900px and report/settings grids stack. Numbers, fields, filters, and tables stack at 700px. Person-row tags and Open actions move under the name at 520px. Text wraps, controls keep their big height, and the page does not scroll sideways.

## Version and preservation policy

- **v1.9.9** is the newest operational build and the only version that should be presented as live.
- **v1.9.8**, **v1.9.7**, **v1.9.6**, **v1.9.5**, **v1.9.4**, **v1.9.3**, and **v1.9.2** remain downloadable as earlier releases.
- **v1.9.1** is preserved unchanged as the previous stable reference release and must not be edited.
- The site root should open or redirect to v1.9.9 so visitors do not land on an older interface.
