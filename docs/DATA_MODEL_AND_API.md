# Data Model, CSV Contracts & Core Engine Reference — current for Braven Pulse v1.9.2 (latest app: [`Braven_Pulse_v1.9.2.html`](../Braven_Pulse_v1.9.2.html); release notes: [RELEASE-1.9.2.md](./RELEASE-1.9.2.md))

## 1. Core Data Structures

### `FellowProfile`
| Field | Type | Null / Unknown Semantics | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Required | Synthetic identifier (e.g., `DEMO-1001`). Never included in aggregate exports. |
| `name` | `string` | Required | Display name (synthetic in demo). Stripped from aggregate views. |
| `campus` | `string` | `"Unknown"` if omitted | Campus name (e.g., `NLU Chicago`, `UIC Chicago`). |
| `gradYear` | `number \| null` | `null` if omitted | Expected graduation year. |
| `industryCluster` | `string` | `"Unknown"` if omitted | Target career track (e.g., `Finance & Risk`, `Technology`, `Healthcare`). |
| `internshipStatus` | `'secured' \| 'interviewing' \| 'none' \| 'unknown'` | `'unknown'` | Explicit internship status only; never inferred. |
| `coldApplications` | `number \| null` | `null` (`Not provided`) | Count of cold applications submitted; `null` is **never** coerced to `0`. |
| `interviews` | `number \| null` | `null` (`Not provided`) | Count of interviews; `null` is **never** coerced to `0`. |
| `barriers` | `string[]` | `[]` | Explicit barriers mentioned (e.g., `network_gap`, `resume_feedback`, `housing_financial`, `time_constraint`). |
| `safetyFlag` | `boolean` | `false` | Set `true` only on explicit housing, food, financial crisis, or distress keywords; routes directly to `Human Review Required` without clinical diagnosis. |
| `rawNote` | `string` | `""` | Original check-in note preserved for staff auditability; never exported to aggregates. |
| `evidence` | `Record<string, string>` | `{}` | Verbatim text spans justifying extracted fields. |
| `override` | `{ tier: string, rationale: string, updatedAt: string } \| null` | `null` | Optional staff override with mandatory rationale. |
| `interventions` | `InterventionRecord[]` | `[]` | History of drafted, human-approved, copied, and outcome-logged interventions. |
| `lastCheckIn` | `string \| null` | `null` | ISO date string of latest check-in. |

### `RiskConfig` (Configurable in Settings)
| Field | Default | Description |
| :--- | :--- | :--- |
| `coldAppsWatchlist` | `10` | Cold applications with `0` interviews that trigger `Watchlist`. |
| `coldAppsHighNeed` | `20` | Cold applications with `0` interviews that trigger `High Need`. |
| `minCellSize` | `5` | Minimum group count required before displaying or exporting an aggregate row. |
| `targetGradYearUrgent` | `2027` | Graduation year where `internshipStatus === 'none'` escalates priority. |

## 2. Core Engine Functions (`src/core/engine.mjs`)

All business logic is implemented as pure, deterministic functions with zero external dependencies:

- `parseIntake(rawNote, metadata)` → Extracts explicit structured fields, verbatim `evidence` spans, and `safetyFlag`. Unstated fields remain `null` or `'unknown'`.
- `validateProfile(profile)` → Returns `{ valid, errors, warnings }` checking required fields, type bounds, and non-negative numeric invariants.
- `findDuplicates(incoming, existingList)` → Detects exact `id` collisions and normalized `(name + campus)` duplicates without silently overwriting records.
- `evaluateNeeds(profile, config)` → Computes deterministic tier (`Human Review Required`, `High Need`, `Watchlist`, `On Track`), numeric need score, and human-readable `reasons[]`. Respects `profile.override` while preserving the underlying computed tier for transparency.
- `draftIntervention(profile, evaluation)` → Produces a tailored, human-editable outreach draft based on triggered needs (never auto-sent).
- `sanitizeAggregate(fellows, config)` → Allowlist-only aggregation by `campus`, `industryCluster`, and `gradYear`. Drops all individual fields and calls `suppressSmallCells()`.
- `suppressSmallCells(groups, minCellSize)` → Replaces counts and rates with `suppressed: true` whenever `count < minCellSize`.
- `parseCsvRows(csvText)` & `importCsv(csvText, existingList)` → RFC-4180 quoted-comma CSV parser that isolates malformed rows without crashing valid imports and flags duplicates.
- `exportStaffCsv(fellows, columnMap)` → Exports staff-operational CSV with customizable Salesforce-compatible column headers.
- `exportAggregateCsv(aggregateResult)` → Exports privacy-safe aggregate CSV containing only allowlisted group columns and suppression flags.

## 3. CSV Import / Export Contract

### Staff Import Columns (Flexible Header Matching)
`fellow_id`, `name`, `campus`, `grad_year`, `industry_cluster`, `internship_status`, `cold_applications`, `interviews`, `last_check_in`, `check_in_note`

### Aggregate Export Columns (Strict Allowlist)
`dimension`, `group_label`, `fellow_count`, `suppressed`, `high_need_count`, `watchlist_count`, `on_track_count`, `secured_internship_rate`

*Note: When `suppressed === true`, all breakdown counts and rates are exported as `"SUPPRESSED (<min)"`.*
