# Braven Pulse 2.0.0 — Full-page fix, plain and readable

Klord: the page was confusing, too much was going on, spacing was inconsistent, Casey L's circle did not match, search leaned left instead of lining up with Show and Sort by, names could look pale, and the safety drafting block made no sense because no AI writes the drafts. Fix everything, remove fluff, kindergartener-simple.

## Safety block removed

- Removed the "Staff review required. Drafting is off for this case" block and its text.
- Removed the safety checkbox, safety flag, safety keyword scan, and Human Review Required priority from the app, reference engine, guide, and tests.
- Every case gets the same fixed message template. The draft area says plainly: "Fixed template, not AI. Check it, edit it, then approve or copy it. Approving does not send anything."
- Old saved records are cleaned on load: removed fields are dropped and an old removed priority returns to Automatic.

## Plain words, one next step

- Priorities: Help first, Keep an eye on, Normal follow-up, Doing well.
- Overview: See who needs help first, three plain numbers, one big Open Fellow queue button, Who needs help first.
- Queue: Find a person, More choices, Why help now, Message draft, What happened.
- Draft actions: Approve, Copy, Needs changes, Use template again.
- Intake: Paste the note here, Next: check it, Check the profile, Save.
- Reports and Settings use plain headings and labels; internal field names are not repeated beside download headings.

## Contrast and pale names fixed

- Names are dark ink at 18px and full opacity in Overview and queue rows, selected or not.
- Muted text, small text, labels, placeholders, banner, Campus picker, and navigation are dark and readable. No opacity dimming on text or controls.
- Small text is at least 14px; labels, buttons, inputs, and navigation are 16px or larger. Focus outlines stay clear.

## Spacing, alignment, eye flow, responsive

- One spacing scale stays: 4, 8, 12, 16, 24, 32, 48 pixels. Cards share padding; related items group together; separate groups get clear space.
- Avatar circles stay identical 40px with centered initials, Casey L included.
- Queue search, Show, Sort by, Priority, and Outcome share aligned edges and 52px control height.
- Eye flow: heading, one supporting line, then straight to the action. No zigzag competing blocks.
- Layout stacks at 1100, 900, 700, and 520 pixels. Buttons stay big, text wraps, and the page does not scroll sideways.

## Duplicate fluff and broken bits fixed

- No duplicate top-bar heading; each view has one heading.
- Reset lives only in Settings under Start over.
- No duplicate full-profile section beside About this Fellow.
- Group report download lives only on Reports.
- Hidden-group rule is explained once on Reports, not on every card.
- Intake guide no longer repeats application and introduction numbers.
- Clear filters is visible whenever search or a filter is on.
- Details rows show a chevron that turns when open.
- Change priority labels come before their fields.
- Partner form stray extra button tag removed; saved requests, edit, and delete stay.
- History download and clear live inside See history.

## Preserved

- Staff-only synthetic workspace. DEMO- records, CSV import requires is_synthetic=true plus a DEMO- ID, small groups stay hidden in Reports, approval sends nothing, no live Braven, CRM, email, SMS, server, or database connection.
- v1.9.9 and earlier remain downloadable. v1.9.1 preserved unchanged.

## Verification

Full sandboxed npm run check: core, static audit, and flow pass, including safety-block removal, every-case template draft, dark names, duplicate-fluff removal, plain priorities, spacing, responsive, and eye-flow checks. Rendered narrow-width geometry, reduced-motion, and console still need live-browser verification after publishing.
