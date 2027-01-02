import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../Braven_Pulse_v1.9.6.html', import.meta.url), 'utf8');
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
  ['Draft is labeled staff review, not fellow view', html.includes('Draft message to Fellow — staff review')],
  ['Fellow outcomes spacing is compact and responsive', html.includes('braven-194-fellow-outcomes-spacing') && html.includes('grid-template-columns:220px minmax(280px,420px)') && html.includes('grid-template-columns:minmax(160px,200px) minmax(0,380px)') && html.includes('<title>Braven Pulse 1.9.6')],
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
for(const [tab,marker] of Object.entries({home:'bp-pie-chart',intake:'saveProfileBtn',queue:'queueTierFilter',aggregate:'exportAggCsvBtn',runbook:'saveRulesBtn'})) {
  sandbox.openView(tab);
  assert.ok(getElementById('appRoot').innerHTML.includes(marker),tab);
  console.log('Rendered',tab);
}
assert.ok(!/<(?:script|link) [^>]*(src|href)="https?:/.test(html));
assert.ok(html.includes('data:font/woff2;base64,'));
