# Braven Pulse 1.9.9 — Consistent spacing, responsive, clear eye flow

Klord: spacing was not consistent, including Casey L's circle not matching the others. The page must change as the screen changes, not break on smaller screens. Spacing and placement should guide eyes from top-left to the action, group related things, use whitespace for hierarchy, and avoid zigzag competing blocks.

## Spacing system

- One scale everywhere: 4, 8, 12, 16, 24, 32, and 48 pixels.
- Cards: 24px padding wide, 16px narrow. Separate groups: 24px apart. Related items inside a group: 8-16px apart.
- Headings, supporting lines, labels, chips, badges, sidebar, top bar, banner, tables, modal, and toasts use the same rhythm.
- Buttons, inputs, selects, and disclosure rows are at least 52px tall with 12px by 16px padding. Main action is 64px.
- Avatar circles are all exactly 40px, fixed width and height, initials centered. Casey L matches every other person.
- Fellow queue search, Show, Sort by, Priority, and Outcome share one alignment grid: same left edge for words, same control edges, same 52px height. Labels stack above controls at 520px.

## Eye flow

- Start top-left: heading, one supporting line, then straight down one aligned column to the action.
- Overview: heading, three numbers, one big Open Fellow queue button, then Who needs help first.
- Fellow queue: Find a person, list, then case. Add check-in: note, review, then guide.
- Reports and Settings: equal aligned cards, related controls grouped, no competing zigzag blocks.

## Responsive

- 1100px: queue list/case and intake panel/guide stack.
- 900px: sidebar becomes labeled top navigation; report and settings grids stack; card padding becomes 16px.
- 700px: plain numbers, fields, filters, duplicate diffs, and priority table stack; action buttons wrap and stay big.
- 520px: person-row tag/Open action moves under the name, report toggle stacks, modal buttons go full width.
- Text wraps, grids use minmax(0, 1fr), tables no longer force a minimum width, and the page does not scroll sideways.

## Preserved

- Lean v1.9.8 screens and plain words kept. No fluff added back. No staff function removed.
- Synthetic safeguards unchanged: DEMO- seed records, CSV import requires is_synthetic=true plus a DEMO- ID, small-group hiding in reports, safety cases suppress automated drafting, draft approval sends nothing, no live Braven/CRM/email/SMS/server/database connection. Staff workspace only, no fellow-facing view.
- v1.9.8 and earlier remain downloadable. v1.9.1 preserved unchanged.

## Verification

Full sandboxed npm run check: core, static audit, and flow pass, including new spacing, avatar, responsive, eye-flow, and big-button checks. Rendered narrow-width geometry, reduced-motion, and console still need live-browser verification after publishing.
