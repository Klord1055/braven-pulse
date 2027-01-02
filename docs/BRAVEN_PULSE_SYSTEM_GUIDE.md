# Braven Pulse System Guide

Current application: **Braven Pulse v2.0.0** (`Braven_Pulse_v2.0.0.html`)

## Purpose and operating boundary

Braven Pulse is a staff workspace. Pick a person, see why they need help, check a fixed message template, approve or copy it, and record what happened. Reports show group numbers only. There is no AI writing messages.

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

The queue badge shows how many people are marked Help first. Selecting a navigation item changes the view without reloading the page. Each view has one clear heading; the top bar only holds the Campus picker.

### Campus picker

The Campus picker filters Overview, Fellow queue, Reports, and downloads. `All campuses` uses every record. Add check-in and Settings are not filtered by campus.

### Start over

**Settings → Start over → Reset data** opens a confirmation dialog. Confirming restores the eight synthetic seed Fellows, default rules, default download headings, an empty partner-request list, and the starting history. Download anything needed first.

### Persistence

The workspace saves Fellow records, rules, CSV mapping, partner requests, and up to 100 activity events in browser `localStorage` under `braven_pulse_demo_state_v1`. Reloading the same file in the same browser restores those values. A different browser, device, downloaded copy, or cleared browser storage can produce a separate workspace. There is no account, synchronization, server database, or shared multi-user state.

## Overview

Overview is the simple first screen: three plain numbers (Need follow-up, Waiting for staff OK, Done this week), one big **Open Fellow queue** button, and **Who needs help first**. The old donut chart was removed from Overview in v1.9.8; group breakdowns live in Reports.

### Three numbers

- **Need follow-up:** not done and no outcome recorded yet.
- **Waiting for staff OK:** message draft is waiting for staff to approve it.
- **Done this week:** marked done or closed since Monday.

The numbers are plain information, not buttons. One big **Open Fellow queue** button is the next step.

### Who needs help first

Up to six people, in priority order. Each row has the same 40px initial circle, a dark readable name, one plain reason, and **Open**. Tap the row to open that person in the queue. This is a staff workspace only; there is no fellow-facing view.

Every number and row comes from the same records as the queue and Reports, so saves, approvals, outcomes, rule changes, imports, and resets show up right away.

## Fellow queue

The queue is the casework screen.

### Finding and filtering cases

Type a name in **Find a person**. Extra choices stay folded under **More choices**: Show, Sort by, Priority, and Outcome. When any filter is on, **Clear filters** is visible next to the count. Selecting a person opens their case beside the list, or below it on a narrow screen.

Search and filters affect only which records are displayed. They do not modify records or aggregate totals outside the queue.

### Case summary and priority explanation

The case shows the name, major, class year, and ID first. **About this Fellow** holds campus, cohort, career area, internship, introductions, applications, and last check-in. There is no second duplicate profile section.

**Why help now?** shows one plain reason. Unknown counts stay unknown and are never treated as zero.

Priority words, from first to last, are:

1. **Help first**
2. **Keep an eye on**
3. **Normal follow-up**
4. **Doing well**

Every case gets the same message template. No case has drafting turned off.

### Message draft

Every case gets a short fixed template filled from confirmed facts. It is not AI. Staff check and edit it. Editing an approved draft puts it back to **Waiting for staff OK**, so old approval never covers new words.

Available actions depend on case state:

- **Approve:** marks the current words approved. This sends nothing.
- **Copy:** copies the words so staff can send them themselves.
- **Needs changes:** marks the draft for editing.
- **Use template again:** puts the fixed template back and clears edits, after asking first.

Approval feeds Overview's Waiting for staff OK number, Reports, the staff file, and History.

### Follow-up outcome

Under **What happened?**, staff record contacted, replied, referred, internship lead, interview, internship secured, closed, or unknown. The change can be undone from the message that appears.

Done outcomes move the person out of active work. Changing the outcome back reopens the case.

### Priority override

Under **Change priority**, pick a priority, write why, and save. Pick **Automatic** to return to the rule. The reason is saved in History.

## Add check-in

Add check-in converts a note or CSV row into a structured Fellow record after staff review.

### Example, typed note, and CSV entry

Staff can:

- choose one of four synthetic example notes;
- start blank and type or paste a synthetic check-in note;
- import a synthetic CSV file.

Example notes cover internship search, missing details, many applications, and needing a plan. They are test inputs, not records of real people.

### Extraction

**Next: check it** reads explicit facts from the note: name, graduation year, major or career area, internship, introductions, applications, dates, and what is in the way. It keeps the words it used and flags missing or conflicting details.

The parser does not invent missing facts. If a count is not stated, it remains blank or unknown rather than becoming zero. Contradictory statements, such as secured and not secured, are flagged for staff review.

### Profile review and validation

The review form exposes the extracted fields for correction before saving. Required fields are marked. Validation checks IDs, names, dates, counts, and allowed status values. Errors must be corrected before the record can be saved.

The side guide shows **Ask next**, the original note, and the words used to fill each field. It does not repeat the application and introduction numbers.

### Duplicate protection

Before saving, the system checks for an exact Fellow ID match and for a normalized name-plus-cohort match. A possible duplicate is never silently merged. Staff choose either:

- **Update saved record**, or
- **Save as a new person**.

CSV import applies the same duplicate logic across existing records and rows in the import batch. Duplicate rows are reported and skipped unless handled through the intake review flow.

### Saving

**Save & follow up** validates the profile, assigns or confirms the synthetic ID, evaluates priority, adds or updates the Fellow record, writes an activity event, saves browser state, and opens the Fellow in the queue. The new record immediately affects Overview, Reports, search, filters, and exports.

### CSV import contract

CSV import requires `fellow_id` and `preferred_name` headers. Supported fields include campus, cohort, graduation year, major, career community, internship status, warm introductions, cold applications, last touchpoint date, blockers, source note, follow-up status, and `is_synthetic`.

Imported rows must have `is_synthetic=true` and a `DEMO-` ID. This is a hard synthetic-data guard for this build. Malformed rows are isolated in the import report; valid rows can still be imported. Quoted commas are supported.

## Reports

Reports converts the currently filtered Fellow records into aggregate views. It does not provide drill-down to individual Fellows.

### Campus and year

This view shows:

- total Fellows;
- approved drafts;
- active or completed follow-ups;
- partner introduction conversations;
- internship pipeline distribution;
- career community breakdown;
- common problems;
- campus counts;
- cohort counts.

### Employer partners

This view shows career-area group counts and a staff-only form to save a partner request: employer name, career area, and what they want to talk about. Saved requests can be edited or deleted. Nothing is sent, no Fellow is selected, and no names are shown.

### Small-cell suppression

Reports use allowlisted aggregate fields only. Names, IDs, contact details, raw notes, evidence, and individual flags are excluded.

The minimum group size is five by default. If any group in a breakdown is smaller than the minimum, the whole breakdown is hidden, so a small group cannot be worked out by subtraction. The rule is explained once at the top of Reports, not repeated on every card. Change the minimum in Settings; it cannot go below five.

### Group report download

**Download group report (CSV)** is on Reports only. It contains group labels and hidden-or-shown values, never individual records.

## Settings

Settings contains follow-up rules, export controls, and activity history.

### Follow-up rules

- **Help first if graduating in or before:** default 2027.
- **Keep an eye on at this many applications:** default 10.
- **Keep an eye on after days with no check-in:** default 30.
- **Hide report groups smaller than:** default 5, never below 5.

**Save rules** updates the queue and Reports right away. **Restore default rules** asks first and can be undone.

These are workspace rules for synthetic operation. They are not presented as official Braven policy.

### Exports

Under **Change download headings**, staff can rename the 15 staff-file headings. Plain field names are shown; internal field names are not repeated beside them.

Export actions:

- **Download staff file (CSV):** synthetic records for review or another test system.
- **Download CSV template:** example row with `is_synthetic=true` and a `DEMO-` ID.
- The group report download lives on Reports, so it is not duplicated here.

CSV generation escapes commas, quotes, and line breaks. Formula-like cell values are neutralized so spreadsheet applications do not execute them as formulas.

### History

History records saves, imports, approvals, outcomes, rule changes, downloads, partner requests, and resets in plain words with local times. **See history** holds the list plus **Download history** and **Clear history**. It is stored in the browser, capped at 100 saved events, and is not a tamper-evident audit system.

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

- graduating soon, no internship, and no introductions -> Help first;
- many applications and no introductions -> Keep an eye on;
- no check-in for a while -> Keep an eye on;
- interviewing or internship secured -> Doing well;
- unknown facts -> questions to ask, not a penalty.

The engine returns the priority, rank, plain reasons, missing questions, computed priority, and override state. Every case can use the fixed message template.

## Synthetic data flow

1. The workspace starts with eight synthetic Fellows covering Help first, Keep an eye on, interviewing, normal follow-up, and done states.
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
| Overview to queue | Big button opens the queue; a person row opens that case |
| Intake to queue | Saved check-in opens the Fellow case |
| Queue to Overview | Approval and outcome changes recalculate the three numbers and list |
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

Until those controls exist and are approved, Braven Pulse v2.0.0 remains a synthetic-data staff workspace.

## v1.9.7 usability corrections

A staff usability pass marked v1.9.6 at 7.0/10 and v1.9.7 fixes all 38 marks: CSV template includes `is_synthetic` with an example row and a template download beside Import; a persistent synthetic-only staff banner and note warning; suppressed report groups use empty hatched bars with scope/reason text; partner requests are staff-logged operational records with an exact count, edit, and confirmed delete, and nothing is sent; queue context is preserved with scope/campus chips; outcome changes offer Undo; draft copy/reset/reject safeguards; duplicate diffs preserve nonblank existing values and CSV duplicates can update, save with a new ID, or download skipped rows; intake starts blank with examples labeled; all 15 export mappings are editable with scope stated; settings ranges are validated; Activity Log uses plain labels and local times with confirmed clear and download; Overview, queue labels/facts, staff vocabulary, intake plain language, mobile labeled navigation and stacked priority cards, readability/touch targets, persistent error toasts, reset focus containment, and reduced-motion scrolling were corrected.

## v1.9.9 spacing, responsive layout, and eye flow

v1.9.9 keeps the lean v1.9.8 screens and puts every view on one spacing scale: 4, 8, 12, 16, 24, 32, and 48 pixels. Cards use 24px padding on wide screens and 16px when narrow. Separate groups sit 24px apart; related items inside a group sit 8-16px apart. Buttons, inputs, selects, and disclosure rows are at least 52px tall; the main action is 64px. Person avatar circles are all exactly 40px with centered initials, including Casey L.

Eye flow starts at the top-left heading, moves to one supporting line, then down one aligned column to the main action. Related controls are grouped inside the same card. Overview reads heading, three numbers, Open Fellow queue, then Who needs help first. Fellow queue reads find, list, then case; search, Show, Sort by, Priority, and Outcome share one alignment grid with the same word edge, control edges, and 52px height. Add check-in reads note, review, then guide. Reports and Settings use equal aligned cards instead of competing blocks.

The layout changes with screen width instead of squeezing. Queue and intake stack at 1100px. The sidebar becomes a labeled top navigation at 900px and report/settings grids stack. Numbers, fields, filters, and tables stack at 700px. Person-row tags and Open actions move under the name at 520px. Text wraps, controls keep their big height, and the page does not scroll sideways.

## v2.0.0 full-page fix

Klord said the page was confusing, spacing was inconsistent, Casey L's circle did not match, search did not line up with Show and Sort by, names could look pale, and the safety drafting block made no sense because no AI writes the drafts. v2.0.0 fixes the whole page:

- The safety drafting block, safety checkbox, safety flag, and Human Review Required tier are removed. Every case gets the same fixed template. The template is not AI; staff check, edit, approve, or copy it, and approving sends nothing.
- Priority words are plain: Help first, Keep an eye on, Normal follow-up, Doing well.
- Names, labels, muted text, placeholders, banner, Campus picker, and navigation are dark and readable at full opacity. Small text is at least 14px; labels and buttons are 16px or larger.
- Duplicate fluff is gone: no duplicate top-bar heading, no Reset in two places, no duplicate full-profile section, no duplicate group-report download, no repeated hidden-group explanation on every report card, and no duplicate intake numbers in the guide.
- Clear filters is visible whenever a filter is on. Details rows show a chevron that turns when open. Draft actions read Approve, Copy, Needs changes, Use template again. Change priority labels come before their fields.
- Spacing keeps the v1.9.9 scale, avatar circles stay identical 40px, search/Show/Sort stay aligned, eye flow goes heading to next step, and layouts stack at 1100, 900, 700, and 520 pixels with no sideways scroll.
- Old saved records are cleaned on load: removed fields are dropped and an old removed priority returns to Automatic.

## Version and preservation policy

- **v2.0.0** is the newest operational build and the only version that should be presented as live.
- **v1.9.9**, **v1.9.8**, **v1.9.7**, **v1.9.6**, **v1.9.5**, **v1.9.4**, **v1.9.3**, and **v1.9.2** remain downloadable as earlier releases.
- **v1.9.1** is preserved unchanged as the previous stable reference release and must not be edited.
- The site root should open or redirect to v2.0.0 so visitors do not land on an older interface.
