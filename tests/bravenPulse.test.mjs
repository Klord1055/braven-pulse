import assert from 'node:assert/strict';
import {
  VERSION, isSynthetic, needScore, sortByNeed, searchFellows,
  makeTemplate, formatDue, validateNote, addFellow, markDone, undoDone,
  makeCohort, trends, pageOf, PAGE_SIZE,
} from '../src/core/engine.mjs';

let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log('ok -', name); };

const a = { fellow_id:'DEMO-1', name:'Casey L.', why:'No warm introductions', goal:'Internship',
  bar:'Applies weekly', stand:'No internship yet', next:'Make a list', due:'2027-01-03',
  done:false, approved:false, is_synthetic:true };
const b = { ...a, fellow_id:'DEMO-2', name:'Sam P.', why:'Doing well', stand:'Internship secured',
  next:'Say thanks', due:'2027-01-20' };

check('version is 2.2.0', () => assert.equal(VERSION, '2.2.0'));
check('synthetic check needs DEMO- and is_synthetic', () => {
  assert.equal(isSynthetic(a), true);
  assert.equal(isSynthetic({ ...a, fellow_id:'REAL-1' }), false);
  assert.equal(isSynthetic({ ...a, is_synthetic:false }), false);
});
check('needier person sorts first', () => {
  assert.deepEqual(sortByNeed([b, a]).map(f => f.name), ['Casey L.', 'Sam P.']);
});
check('done goes last', () => {
  const done = markDone([a, b], 'DEMO-1');
  assert.equal(sortByNeed(done)[1].name, 'Casey L.');
  assert.equal(needScore(done[0]), 999);
});
check('undo done restores', () => {
  const back = undoDone(markDone([a], 'DEMO-1'), 'DEMO-1');
  assert.equal(back[0].done, false);
});
check('search finds by name and why', () => {
  assert.equal(searchFellows([a, b], 'casey').length, 1);
  assert.equal(searchFellows([a, b], 'warm').length, 1);
  assert.equal(searchFellows([a, b], '').length, 2);
  assert.equal(searchFellows([a, b], 'zzz').length, 0);
});
check('template is fixed words with next step and due', () => {
  const t = makeTemplate(a);
  assert.match(t, /Hi Casey/);
  assert.match(t, /Make a list/);
  assert.match(t, /Jan 3/);
});
check('formatDue plain', () => assert.equal(formatDue('2027-01-03'), 'Jan 3'));
check('validateNote plain errors', () => {
  assert.deepEqual(validateNote({ name:'', note:'', next:'', due:'' }),
    ['Write the name.', 'Write the note.', 'Write the next step.', 'Pick a due date.']);
  assert.deepEqual(validateNote({ name:'Alex W.', note:'Needs help', next:'Pick roles', due:'2027-01-10' }), []);
});
check('addFellow makes synthetic DEMO record', () => {
  const { errors, fellow } = addFellow([a], { name:'Alex W.', note:'No applications yet', next:'Pick 5 roles', due:'2027-01-10' });
  assert.deepEqual(errors, []);
  assert.equal(isSynthetic(fellow), true);
  assert.equal(fellow.why, 'No applications yet');
  assert.equal(fellow.done, false);
});
check('addFellow rejects empty', () => {
  const { errors, fellow } = addFellow([], { name:'', note:'', next:'', due:'' });
  assert.equal(fellow, null);
  assert.equal(errors.length, 4);
});


check('cohort is 100 synthetic people, unique ids and names', () => {
  const cohort = makeCohort();
  assert.equal(cohort.length, 100);
  assert.ok(cohort.every(isSynthetic));
  assert.equal(new Set(cohort.map(f => f.fellow_id)).size, 100);
  assert.equal(new Set(cohort.map(f => f.name)).size, 100);
});
check('cohort is varied', () => {
  const cohort = makeCohort();
  assert.ok(new Set(cohort.map(f => f.goal)).size >= 8);
  assert.ok(new Set(cohort.map(f => f.blocker)).size >= 8);
  assert.ok(new Set(cohort.map(f => f.nextKind)).size >= 8);
  assert.ok(new Set(cohort.map(f => f.due)).size >= 20);
  assert.ok(cohort.every(f => f.why && f.bar && f.stand && f.next && f.due));
});
check('cohort is deterministic', () => {
  assert.deepEqual(makeCohort(), makeCohort());
});
check('trends plain counts', () => {
  const t = trends(makeCohort());
  assert.equal(t.total, 100);
  assert.ok(t.overdue > 0);
  assert.ok(t.dueThisWeek > 0);
  assert.ok(t.done > 0);
  assert.ok(t.topBlockers.length >= 3 && t.topBlockers.length <= 4);
  assert.ok(t.topNextSteps.length >= 3 && t.topNextSteps.length <= 4);
  assert.ok(t.topBlockers.every(r => r.count >= 5));
  assert.ok(t.topNextSteps.every(r => r.count >= 5));
});
check('small groups under 5 stay hidden', () => {
  const mk = (id, blocker, nextKind) => ({ fellow_id:'DEMO-'+id, name:'P'+id, blocker, nextKind,
    why:'x', goal:'g', bar:'b', stand:'s', next:'n', due:'2027-01-05',
    done:false, approved:false, is_synthetic:true });
  const list = [
    ...Array.from({length:4}, (_,i) => mk(i, 'Rare blocker', 'Rare step')),
    ...Array.from({length:6}, (_,i) => mk(10+i, 'Common blocker', 'Common step')),
  ];
  const t = trends(list);
  assert.deepEqual(t.topBlockers, [{ label:'Common blocker', count:6 }]);
  assert.deepEqual(t.topNextSteps, [{ label:'Common step', count:6 }]);
});
check('list pages 25 at a time', () => {
  const cohort = makeCohort();
  assert.equal(PAGE_SIZE, 25);
  assert.equal(pageOf(cohort).length, 25);
  assert.equal(pageOf(cohort, 50).length, 50);
  assert.equal(pageOf(cohort, 500).length, 100);
});

console.log(`core ${passed}/${passed} passed`);
