import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../Braven_Pulse_v2.0.0.html', import.meta.url), 'utf8');
const engine = fs.readFileSync(new URL('../src/core/engine.mjs', import.meta.url), 'utf8');
const checks = [
  ['HTML document has a main landmark', /<main id="appRoot"/.test(html)],
  ['Skip link is present', /class="skip-link" href="#appRoot"/.test(html)],
  ['Reduced-motion preference is respected', /prefers-reduced-motion: reduce/.test(html)],
  ['Reduced-motion disables pie-slice lift transform', /prefers-reduced-motion:reduce\)\{[\s\S]*?bp-pie-slice:hover[\s\S]*?transform:none/.test(html)],
  ['Keyboard focus styling is present', /:focus-visible/.test(html)],
  ['UI uses complementary aggregate suppression', /totalSuppressedCells/.test(html) && /smallCellMinSize/.test(html)],
  ['Explanatory prototype copy is removed from product UI', !/How it works|Prototype boundary|Your 15-minute weekly checklist|SAMPLE DATA|Sample records|Download demo files|Local Demo Activity Log|Note on staff time/.test(html)],
  ['UI import requires synthetic classification', /imports require is_synthetic=true/.test(html)],
  ['UI outreach no longer claims to be from Braven', !/checking in from Braven/.test(html)],
  ['UI contains all five workspace tabs', ['Overview','Fellow queue','Add check-in','Reports','Settings'].every((s) => html.includes(s))],
  ['New persistent left navigation is present', /class="bp-sidebar"/.test(html)],
  ['Workspace topbar is separate from sidebar', /class="bp-topbar"/.test(html)],
  ['Navigation is vertically structured', /class="bp-side-nav"/.test(html)],
  ['Responsive mobile layout is defined', /@media\(max-width:560px\)/.test(html)],
  ['Hidden utility is self-contained without CDN', /\.hidden\s*\{\s*display:none !important/.test(html)],
  ['Reset modal has an explicit visible state', /#resetModal:not\(\.hidden\)\s*\{[\s\S]*?display:flex !important/.test(html)],
  ['Toast container has explicit fixed positioning', /#toastContainer\s*\{[\s\S]*?position:fixed !important/.test(html)],
  ['Startup failure produces a visible diagnostic', /WORKSPACE STARTUP ERROR/.test(html)],
  ['Official Braven SVG is embedded for standalone use', html.includes('src="data:image/svg+xml;base64,')],
  ['Official SVG preserves the Braven red and white lockup', fs.existsSync(new URL('../assets/braven-logo-white.svg', import.meta.url)) && /#eb3b45/.test(fs.readFileSync(new URL('../assets/braven-logo-white.svg', import.meta.url), 'utf8')) && /#fff/.test(fs.readFileSync(new URL('../assets/braven-logo-white.svg', import.meta.url), 'utf8'))],
  ['Mobile navigation uses labeled grid',html.includes('nav.bp-side-nav{display:grid')],
  ['Local layout fallback covers core grid and flex', /braven-local-layout-fallback/.test(html) && /#appRoot \.grid\s*\{display:grid\}/.test(html) && /#appRoot \.flex\s*\{display:flex\}/.test(html)],
  ['Sidebar logo contrast overrides legacy header styles', /body > header\.bp-sidebar\s*\{[\s\S]*?background:linear-gradient\(180deg,#17304F 0%,#10243D 100%\) !important/.test(html)],
  ['Unified Inter/system typography tokens are present', /--bp-font-ui:\s*"Inter"/.test(html) && /--bp-font-mono:/.test(html)],
  ['Readable minimum utility text size is 12px', /--bp-type-xs:\s*12px/.test(html)],
  ['Form controls inherit the interface font and readable sizing', /#appRoot button, #appRoot input, #appRoot select, #appRoot textarea\s*\{[\s\S]*?font-size:13px !important/.test(html)],
  ['Headings use a consistent hierarchy', /#appRoot h1[\s\S]*?#appRoot h2[\s\S]*?#appRoot h3/.test(html)],
  ['Core engine uses complementary suppression', /hide the entire dimension if any positive cell/.test(engine)],
  ['Core engine preserves parser conflict state', /extraction_conflicts: extractionConflicts/.test(engine)],
  ['Core engine requires explicit synthetic import marker', /rawObj\.is_synthetic === 'true'/.test(engine)],
  ['Queue has an explicit sort control', /id="queueSort"/.test(html) && /Priority first/.test(html) && /Last check-in, newest first/.test(html)],
  ['No dead jumpQueue handler remains', !/jumpQueue/.test(html)],
  ['Every button declares type=button', ![...html.matchAll(/<button\b[^>]*>/g)].some(m=>!/type=/.test(m[0]))],
  ['Override reason has an accessible label', /for="overrideReasonInput"/.test(html)],
  ['Export column inputs are labeled', /aria-label="Export column name for/.test(html)],
  ['Approval does not send is stated in the queue', /Approving does not send anything/.test(html)],
  ['CSV synthetic requirement is stated before import', /CSV rows must have is_synthetic=true and a DEMO- ID/.test(html)],
  ['Reports and Settings use top-level headings', />Reports<\/h1>/.test(html) && />Settings<\/h1>/.test(html)],
  ['Readable minimum text override is present', /braven-195-clarity-and-readability/.test(html)],
  ['Staff-only workspace: no fellow-facing view wording', !/view as fellow|View all Fellows|Fellow Support Workspace/i.test(html) && html.includes('Open Fellow queue') && html.includes('Staff Workspace')],
  ['Draft is a plain fixed template, not AI', html.includes('Message draft') && html.includes('Fixed template, not AI') && html.includes('Approving does not send anything')],
  ['Fellow outcomes spacing is compact and responsive', html.includes('braven-194-fellow-outcomes-spacing') && html.includes('grid-template-columns:220px minmax(280px,420px)') && html.includes('grid-template-columns:minmax(160px,200px) minmax(0,380px)') && html.includes('<title>Braven Pulse 2.0.0')],
  ['CSV template includes is_synthetic and example row', /CSV_TEMPLATE[^;]*is_synthetic/.test(html) && html.includes('Download CSV template') && html.includes('downloadTemplateBtn')],
  ['Persistent synthetic-only staff banner', html.includes('Synthetic records only. Do not enter real Fellow data.') && html.includes('Do not enter real Fellow data')],
  ['Suppressed bars are empty hatched, not full width', html.includes('Hidden: group smaller than 5') && !html.includes('bp-report-bar-fill suppressed" style="width:100%')],
  ['Reports explain scope and suppression', html.includes('bp-report-summary') && html.includes('cannot be worked out by subtraction')],
  ['Partner logging is staff-only with edit/delete', html.includes('Log a partner request (staff only)') && html.includes('data-partner-edit') && html.includes('data-partner-delete') && html.includes('Partner requests saved by staff')],
  ['Queue context preserved and scope chip shown', !/btn\.dataset\.tab==='queue'\{resetQueue/.test(html) && html.includes('clearScopeChip') && html.includes('Campus: ${escapeHtml(state.campusFilter)}')],
  ['Campus labeled and disabled on intake', html.includes('>Campus</label>') && html.includes("select.disabled=state.activeTab==='intake'")],
  ['Outcome undo without filter reset', html.includes("label:'Undo'") && html.includes('Done this week')],
  ['Draft guide and safeguards', html.includes('240-character guide') && html.includes('This draft is not approved yet') && html.includes('Use the template again?')],
  ['Duplicate diff and CSV duplicate actions', html.includes('Existing:') && html.includes('data-csv-dup-update') && html.includes('downloadSkippedCsvBtn') && html.includes('viewImportedBtn')],
  ['Intake starts blank, example labeled', html.includes('Example loaded') && html.includes('Replace the note you typed?')],
  ['All export mappings and scope helper', html.includes('state.csvMapping.map') && html.includes('Restore default column names') && html.includes('Queue search and filters do not apply')],
  ['Settings range validation', html.includes('ruleChecks') && html.includes('Rules saved. Fellow queue and Reports updated.')],
  ['Activity plain, local, confirm/download', html.includes('downloadLogBtn') && html.includes('toLocaleString()') && html.includes('Clear the activity log?')],
  ['Overview heading and one big queue button', html.includes("titleRow('Overview'") && html.includes('bp-big-button') && html.includes('Who needs help first')],
  ['Lean v1.9.8: plain numbers, no donut on Overview, collapsed extras', html.includes('braven-198-lean') && html.includes('bp-plain-numbers') && !html.includes('class="box bp-analytics-card"') && html.includes('More choices') && html.includes('Use an example') && html.includes('Add many from a file (CSV)') && html.includes('Change download headings') && html.includes('See history')],
  ['Queue visible labels, facts, selection notice', html.includes('>Find a person</label>') && html.includes('>Priority</label>') && html.includes('bp-facts-row') && html.includes('Selected case changed')],
  ['Staff vocabulary, no coach labels', !/Talk to a coach|Coach brief|Staff \/ Coach/.test(html) && html.includes('Quick facts')],
  ['Override reason required', html.includes('Add a short reason for this priority change')],
  ['Intake plain language and date input', html.includes('How this profile was filled') && html.includes('Most details found') && html.includes('id="f_date" type="date"') && html.includes('Campus name')],
  ['One group report download name', (html.match(/Download group report \(CSV\)/g)||[]).length===1 && !html.includes('Anonymized Aggregate CSV')],
  ['Old internal names removed', !/Intervention Queue|Aggregate View|default risk rules/.test(html)],
  ['Mobile labels and stacked priority cards', html.includes('bp-nav-label') && html.includes('bp-priority-table tr{border:1px') && html.includes('urgent</span>')],
  ['Readability and touch targets', html.includes('braven-197-usability-fixes') && html.includes('min-height:40px')],
  ['Toast errors persistent and dismissible', html.includes('Dismiss notification') && html.includes("tone!=='error'&&tone!=='warn'")],
  ['Reset describedby and inert background', html.includes('aria-describedby="resetModalDesc"') && html.includes('el.inert=true')],
  ['Reduced motion scroll auto', /prefers-reduced-motion: reduce\)\{html\{scroll-behavior:auto/.test(html)],
  ['Consistent spacing scale v1.9.9', html.includes('braven-199-consistent-spacing-responsive-eye-flow') && html.includes('--bp-space-1:4px;--bp-space-2:8px;--bp-space-3:12px;--bp-space-4:16px') && html.includes('--bp-space-5:24px;--bp-space-6:32px;--bp-space-7:48px') && html.includes('--bp-card-pad:24px') && html.includes('--bp-control-height:52px') && html.includes('--bp-primary-height:64px')],
  ['Avatar circles identical and centered', html.includes('--bp-avatar-size:40px') && html.includes('.bp-avatar,#appRoot .avatar,#appRoot .bp-fellow-avatar') && html.includes('flex:0 0 var(--bp-avatar-size)!important') && html.includes('place-items:center!important') && (html.match(/class="bp-avatar"/g)||[]).length>=2 && html.includes('bp-person-text')],
  ['Responsive stacking, no sideways scroll', html.includes('overflow-x:clip') && html.includes('@media(max-width:1100px)') && html.includes('@media(max-width:900px)') && html.includes('@media(max-width:700px)') && html.includes('@media(max-width:520px)') && html.includes('grid-template-areas:"avatar text" "avatar action"') && html.includes('#appRoot .bp-priority-table{width:100%!important;min-width:0!important')],
  ['Eye flow top-left grouped hierarchy', html.includes('Eyes start top-left') && html.includes('.dash-head,#appRoot .intro') && html.includes('align-items:flex-start!important') && html.includes('--bp-reading-max:960px') && html.includes('gap:var(--bp-section-gap)!important')],
  ['Big buttons remain big when narrow', html.includes('min-height:var(--bp-control-height)!important') && html.includes('min-height:var(--bp-primary-height)!important') && html.includes('min-height:64px!important;padding:var(--bp-space-2) var(--bp-space-1)!important')],
  ['Queue search Show Sort aligned grid', html.includes('Queue search/Show/Sort alignment') && html.includes('width:calc(100% - 32px)!important;margin-left:var(--bp-space-4)!important') && html.includes('#appRoot .roster .filters{') && html.includes('grid-template-columns:96px minmax(0,1fr)!important') && html.includes('#appRoot .roster .bp-filter-group{')],
  ['v2 safety drafting block removed everywhere', !/possible_safety_concern|human_review_required|Human Review Required|Staff review required\. Drafting is off|personal stability or safety|f_safety|suppressAutoDraft/.test(html) && !/possible_safety_concern|human_review_required|suppressAutoDraft/.test(engine)],
  ['v2 names and muted text are dark, never pale', html.includes('braven-200-full-fix') && html.includes('--bp-muted:#334155') && html.includes('#appRoot .bp-person-text b') && html.includes('color:var(--bp-ink)!important;font-size:18px!important') && html.includes('opacity:1!important')],
  ['v2 duplicate fluff removed', !html.includes('View full profile') && !html.includes('id="exportAggCsvBtn2"') && !html.includes('id="quickMinCell"') && !html.includes('id="bpTopbarHeading"') && (html.match(/Download group report \(CSV\)/g)||[]).length===1],
  ['v2 plain priority words and clear filters', html.includes('Help first') && html.includes('Keep an eye on') && html.includes('Normal follow-up') && html.includes('Doing well') && html.includes('id="clearFiltersBtn"')],
  ['v2 responsive and eye-flow rules retained', html.includes('@media(max-width:1100px)') && html.includes('@media(max-width:900px)') && html.includes('@media(max-width:700px)') && html.includes('@media(max-width:520px)') && html.includes('overflow-x:clip')],
];
for (const [label, ok] of checks) {
  assert.ok(ok, label);
  console.log(`  PASS  ${label}`);
}
console.log(`\nStatic UI audit: ${checks.length}/${checks.length} passed.`);

import vm from 'node:vm';
const inline = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const nodes = new Map();
function getElementById(id) {
  if (!nodes.has(id)) nodes.set(id,{addEventListener(){},setAttribute(){},appendChild(){},focus(){},click(){},querySelector:()=>null,querySelectorAll:()=>[],classList:{add(){},remove(){}},value:'',innerHTML:'',style:{}});
  return nodes.get(id);
}
const document = { getElementById, createElement:(tag)=>getElementById('created-'+tag), querySelector:(sel)=>getElementById(sel), querySelectorAll:()=>[], addEventListener(){}, body:getElementById('body') };
const sandbox = {document,console,window:{},setTimeout(){}};
vm.runInNewContext(inline.replace('function render() {','globalThis.openView = tab => {state.activeTab = tab; render()}; function render() {'),sandbox);
for(const [tab,marker] of Object.entries({home:'bp-plain-numbers',intake:'saveProfileBtn',queue:'queueTierFilter',aggregate:'exportAggCsvBtn',runbook:'saveRulesBtn'})) {
  sandbox.openView(tab);
  assert.ok(getElementById('appRoot').innerHTML.includes(marker),tab);
  console.log('Rendered',tab);
}
assert.ok(!/<(?:script|link) [^>]*(src|href)="https?:/.test(html));
assert.ok(html.includes('data:font/woff2;base64,'));
