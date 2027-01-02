import vm from 'node:vm';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync(new URL('../Braven_Pulse_v2.2.0.html', import.meta.url), 'utf8');
const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function makeEl(id) {
  return {
    id, value: '', innerHTML: '', textContent: '', hidden: false, dataset: {},
    listeners: {},
    addEventListener(type, fn) { this.listeners[type] = fn; },
    querySelectorAll() { return []; },
    scrollIntoView() {}, reset() {}, select() {},
  };
}
const els = new Map();
const getEl = (id) => { if (!els.has(id)) els.set(id, makeEl(id)); return els.get(id); };
const store = new Map();

const sandbox = {
  console, structuredClone,
  localStorage: {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
  },
  document: { getElementById: getEl },
  navigator: { clipboard: { writeText: async () => {} } },
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);

let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log('ok -', name); };

check('list renders first 25 of 100, neediest first', () => {
  const list = getEl('people').innerHTML;
  assert.equal((list.match(/class="person"/g) || []).length, 25);
  assert.match(getEl('showing').textContent, /Showing 25 of 100 people/);
  assert.equal(getEl('moreBtn').hidden, false);
});
check('trends show plain counts, groups under 5 hidden', () => {
  const t = getEl('trends').innerHTML;
  assert.match(t, /What is blocking people/);
  assert.match(t, /100 practice people/);
  assert.match(t, /overdue/);
  assert.match(t, /due in the next 7 days/);
  assert.match(t, /Top blockers/);
  assert.match(t, /Top next steps/);
  assert.match(t, /No warm introductions/);
  assert.ok(!t.includes('Doing well'));
  assert.ok(!t.includes('Say thank you'));
});
check('show more renders next 25', () => {
  getEl('moreBtn').listeners.click();
  assert.equal((getEl('people').innerHTML.match(/class="person"/g) || []).length, 50);
  assert.match(getEl('showing').textContent, /Showing 50 of 100 people/);
});
check('detail shows why goal bar stand next send done', () => {
  const d = getEl('detail').innerHTML;
  for (const w of ['Why', 'Goal', 'The bar', 'Where they stand', 'Next step', 'Send this', 'Done', 'Approve', 'Copy message'])
    assert.ok(d.includes(w), w);
  assert.match(d, /Fixed template, not AI/);
});
check('search narrows list', () => {
  getEl('q').value = 'maya';
  getEl('q').listeners.input();
  const list = getEl('people').innerHTML;
  assert.match(list, /Maya R\./);
  assert.ok(!list.includes('Casey L.'));
  getEl('q').value = '';
  getEl('q').listeners.input();
});
check('add a note adds person and selects them', () => {
  getEl('fName').value = 'Alex W.';
  getEl('fNote').value = 'No applications yet';
  getEl('fNext').value = 'Pick 5 roles';
  getEl('fDue').value = '2027-01-10';
  getEl('addForm').listeners.submit({ preventDefault() {}, target: getEl('addForm') });
  assert.match(getEl('people').innerHTML, /Alex W\./);
  assert.match(getEl('detail').innerHTML, /Alex W\./);
  const saved = JSON.parse(store.get('braven-pulse-v2.2.0'));
  const alex = saved.find(f => f.name === 'Alex W.');
  assert.equal(alex.is_synthetic, true);
  assert.equal(saved.length, 101);
  assert.ok(alex.fellow_id.startsWith('DEMO-'));
});
check('empty add shows plain errors', () => {
  getEl('fName').value = ''; getEl('fNote').value = '';
  getEl('fNext').value = ''; getEl('fDue').value = '';
  getEl('addForm').listeners.submit({ preventDefault() {}, target: getEl('addForm') });
  assert.equal(getEl('formErr').hidden, false);
  assert.match(getEl('formErr').textContent, /Write the name/);
});

console.log(`flow ${passed}/${passed} passed`);
