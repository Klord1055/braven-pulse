import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../Braven_Pulse_v2.2.0.html', import.meta.url), 'utf8');
const engine = fs.readFileSync(new URL('../src/core/engine.mjs', import.meta.url), 'utf8');
const readme = fs.readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const index = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log('ok -', name); };

check('one page heading verb-first', () => {
  assert.match(html, /<h1>Who needs help first<\/h1>/);
  assert.match(html, /Tap a name\. See why\. Do the next step\./);
});
check('MLT steps present', () => {
  for (const w of ['Why', 'Goal', 'The bar', 'Where they stand', 'Next step', 'Send this', 'Done', 'Add a note'])
    assert.ok(html.includes(w), w);
});
check('removed fluff absent', () => {
  for (const w of ['Reports', 'donut', 'Employer partner', 'Settings', 'CSV', 'Campus',
    'Overview', 'Fellow queue', 'Add check-in', 'priority_tier', 'follow_up_status',
    'smallCell', 'export', 'activity log'])
    assert.ok(!html.toLowerCase().includes(w.toLowerCase()), 'still has ' + w);
});
check('search only, no filter chips', () => {
  assert.match(html, /Find a person/);
  assert.ok(!html.includes('<select'));
});
check('template not AI, approve sends nothing', () => {
  assert.match(html, /Fixed template, not AI/);
  assert.match(html, /Approving sends nothing/);
  assert.match(html, /Approve/);
  assert.match(html, /Copy message/);
});
check('synthetic staff-only boundary', () => {
  assert.match(html, /Staff only/);
  assert.match(html, /Do not type real student data/);
  assert.ok((html.match(/is_synthetic:true/g) || []).length >= 8);
  assert.ok((html.match(/DEMO-/g) || []).length >= 8);
});
check('big buttons and spacing scale', () => {
  assert.match(html, /min-height:64px/);
  assert.match(html, /min-height:52px/);
  assert.match(html, /--s5:24px/);
  assert.match(html, /width:40px;height:40px/); // avatar circles identical
});
check('responsive stack', () => {
  assert.match(html, /@media \(max-width:560px\)/);
  assert.match(html, /flex-wrap:wrap/);
});
check('no network calls', () => {
  assert.ok(!/fetch\(|XMLHttpRequest|https?:\/\//.test(html));
});
check('engine lean', () => {
  assert.match(engine, /VERSION = '2\.2\.0'/);
  assert.ok(!/CSV|partner|smallCell|priority_tier/i.test(engine));
});
check('root points to v2.2.0', () => {
  assert.match(index, /Braven_Pulse_v2\.2\.0\.html/);
  assert.match(readme, /v2\.2\.0/);
  assert.equal(pkg.version, '2.2.0');
});


check('100-person cohort and plain trends on the one page', () => {
  assert.match(html, /100 practice people/);
  assert.match(html, /What is blocking people/);
  assert.match(html, /Top blockers/);
  assert.match(html, /Top next steps/);
  assert.match(html, /due in the next 7 days/);
  assert.match(html, /Groups under 5 stay hidden/);
  assert.match(html, /for\(let i=0;i<92;i\+\+\)/);
  assert.match(engine, /makeCohort/);
  assert.match(engine, /SMALL_GROUP_MIN = 5/);
});
check('list renders 25 at a time with show more', () => {
  assert.match(html, /const PAGE_SIZE = 25/);
  assert.match(html, /Show more people/);
  assert.match(html, /list\.slice\(0, shown\)/);
  assert.match(html, /Showing '/);
});

console.log(`static ${passed}/${passed} passed`);
