import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  SEED_FELLOWS,
  DEFAULT_RULES,
  DEFAULT_CSV_MAPPING,
  parseIntake,
  validateProfile,
  findDuplicates,
  evaluateNeeds,
  draftIntervention,
  sanitizeAggregate,
  suppressSmallCells,
  importCsv,
  exportStaffCsv,
  exportAggregateCsv,
} from '../src/core/engine.mjs';

let passed = 0;
let failed = 0;
const results = [];

function test(name, fn) {
  try {
    fn();
    passed += 1;
    results.push({ name, status: 'PASS' });
    console.log(`  PASS  ${name}`);
  } catch (err) {
    failed += 1;
    results.push({ name, status: 'FAIL', error: err.message });
    console.error(`  FAIL  ${name}\n        ${err.message}`);
  }
}

console.log('\nRunning Braven Pulse Automated Test Suite...\n');

// 1. Parsing tests
test('parseIntake extracts explicit facts and captures evidence', () => {
  const note = 'Junior graduating 2027. Finance major. Has not secured an internship. Submitted 12 applications and has no warm introductions.';
  const res = parseIntake(note);
  assert.equal(res.extracted.graduation_year, 2027);
  assert.equal(res.extracted.major, 'Finance');
  assert.equal(res.extracted.career_community, 'Finance');
  assert.equal(res.extracted.internship_status, 'none');
  assert.equal(res.extracted.warm_intros_count, 0);
  assert.equal(res.extracted.cold_applications_count, 12);
  assert.equal(res.confidence, 'high');
  assert.ok(res.evidence.graduation_year);
  assert.ok(res.evidence.warm_intros_count);
});

test('parseIntake NEVER invents missing facts and keeps unknown != 0', () => {
  const res = parseIntake('Spoke with Alex briefly. Check-in went fine, wants to talk next week.');
  assert.equal(res.extracted.graduation_year, null);
  assert.equal(res.extracted.major, null);
  assert.equal(res.extracted.internship_status, 'unknown');
  assert.equal(res.extracted.warm_intros_count, null);
  assert.equal(res.extracted.cold_applications_count, null);
  assert.equal(res.confidence, 'low');
  assert.ok(res.missingInfo.length >= 4);
});

test('parseIntake does not create a safety flag or block drafting', () => {
  const res = parseIntake('Junior graduating 2027, Data Science. Facing an eviction notice this month.');
  assert.equal('possible_safety_concern' in res.extracted, false);
  assert.equal(res.evidence.possible_safety_concern, undefined);
});

// 2. Validation & Duplicates
test('validateProfile rejects missing ID/name and invalid dates/counts', () => {
  const bad = validateProfile({
    fellow_id: '',
    preferred_name: '',
    graduation_year: 1999,
    warm_intros_count: -3,
    last_touchpoint_date: '12/31/2026',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.length >= 4);
});

test('findDuplicates detects exact ID and name+cohort without silently merging', () => {
  const byId = findDuplicates({ fellow_id: 'DEMO-1001', preferred_name: 'Other', cohort: '2028' }, SEED_FELLOWS);
  assert.equal(byId.hasDuplicate, true);
  assert.equal(byId.matchType, 'exact_id');

  const byName = findDuplicates({ fellow_id: 'DEMO-9999', preferred_name: 'maya r.', cohort: '2027 demo cohort' }, SEED_FELLOWS);
  assert.equal(byName.hasDuplicate, true);
  assert.equal(byName.matchType, 'name_and_cohort');

  const unique = findDuplicates({ fellow_id: 'DEMO-9999', preferred_name: 'Unique N.', cohort: '2027 Demo Cohort' }, SEED_FELLOWS);
  assert.equal(unique.hasDuplicate, false);
});

// 3. Deterministic Risk Rules & Overrides
test('evaluateNeeds flags Class of 2027 + no internship + 0 warm intros as urgent', () => {
  const maya = SEED_FELLOWS.find((f) => f.fellow_id === 'DEMO-1001');
  const res = evaluateNeeds(maya, DEFAULT_RULES);
  assert.equal(res.tier, 'urgent');
  assert.ok(res.reasons[0].includes('no introductions'));
});

test('evaluateNeeds does NOT penalize unknown data as 0 or urgent', () => {
  const taylor = SEED_FELLOWS.find((f) => f.fellow_id === 'DEMO-1004');
  const res = evaluateNeeds(taylor, DEFAULT_RULES);
  assert.equal(res.tier, 'routine_follow_up');
  assert.ok(res.missingQuestions.length >= 3);
});

test('every case gets the same fixed template draft for staff review', () => {
  const morgan = SEED_FELLOWS.find((f) => f.fellow_id === 'DEMO-1008');
  const evalRes = evaluateNeeds(morgan, DEFAULT_RULES);
  assert.notEqual(evalRes.tier, 'human_review_required');
  assert.equal('suppressAutoDraft' in evalRes, false);
  const draft = draftIntervention(morgan, evalRes);
  assert.equal(draft.suppressed, false);
  assert.ok(draft.messageDraft.includes('Morgan'));
});

test('evaluateNeeds honors configurable thresholds and human overrides', () => {
  const devon = SEED_FELLOWS.find((f) => f.fellow_id === 'DEMO-1007'); // 16 cold apps, 0 warm intros, searching
  assert.equal(evaluateNeeds(devon, { ...DEFAULT_RULES, coldAppWatchlistThreshold: 10 }).tier, 'watchlist');
  assert.equal(evaluateNeeds(devon, { ...DEFAULT_RULES, coldAppWatchlistThreshold: 20 }).tier, 'routine_follow_up');

  const overridden = { ...devon, override_tier: 'urgent', override_reason: 'Coach requested priority outreach' };
  const ovRes = evaluateNeeds(overridden, DEFAULT_RULES);
  assert.equal(ovRes.tier, 'urgent');
  assert.equal(ovRes.isOverridden, true);
  assert.ok(ovRes.reasons[0].includes('Staff override applied'));
});

// 4. Privacy Sanitizer & Small-Cell Suppression (Adversarial PII Test)
test('sanitizeAggregate blocks adversarial PII leakage (name, email, phone, SSN, raw note)', () => {
  const adversarialFellows = [
    ...SEED_FELLOWS,
    {
      ...SEED_FELLOWS[0],
      fellow_id: 'ADV-9999',
      preferred_name: 'SecretPerson_XYZ',
      source_note: 'Email secret.student@univ.edu phone 312-555-0199 SSN 123-45-6789 eviction crisis',
      blockers: ['Personal eviction crisis at 123 Main St'],
    },
  ];
  const agg = sanitizeAggregate(adversarialFellows, DEFAULT_RULES, []);
  const jsonDump = JSON.stringify(agg);
  const csvDump = exportAggregateCsv(agg);

  for (const forbidden of [
    'SecretPerson_XYZ', 'ADV-9999', 'DEMO-1001', 'Maya R.',
    'secret.student@univ.edu', '312-555-0199', '123-45-6789',
    'eviction', '123 Main St', 'source_note',
  ]) {
    assert.equal(jsonDump.includes(forbidden), false, `PII leaked into aggregate JSON: ${forbidden}`);
    assert.equal(csvDump.includes(forbidden), false, `PII leaked into aggregate CSV: ${forbidden}`);
  }
});

test('suppressSmallCells masks groups smaller than configured minimum', () => {
  const res = suppressSmallCells({ Finance: 6, Healthcare: 2, Tech: 0 }, 5);
  assert.equal(res.cells.Finance.suppressed, false);
  assert.equal(res.cells.Finance.count, 6);
  assert.equal(res.cells.Healthcare.suppressed, true);
  assert.equal(res.cells.Healthcare.count, null);
  assert.equal(res.cells.Healthcare.display, '< 5 (suppressed)');
  assert.equal(res.cells.Tech.suppressed, false);
  assert.equal(res.cells.Tech.count, 0);
});

// 5. CSV Import / Export (Real demo_fellows.csv + Malformed CSV)
test('importCsv parses supplied demo_fellows.csv cleanly with quoted commas', () => {
  const csvText = fs.readFileSync(new URL('../data/demo_fellows.csv', import.meta.url), 'utf8');
  const res = importCsv(csvText, []);
  assert.equal(res.ok, true);
  assert.equal(res.errors.length, 0);
  assert.equal(res.imported.length, 6);
  assert.ok(res.imported.every((f) => f.is_synthetic === true));
  const taylor = res.imported.find((f) => f.fellow_id === 'DEMO-1004');
  assert.equal(taylor.warm_intros_count, null);
  assert.equal(taylor.internship_status, 'unknown');
});

test('importCsv handles malformed CSV, missing headers, and duplicates gracefully', () => {
  const badHeaders = importCsv('col_a,col_b\n1,2', []);
  assert.equal(badHeaders.ok, false);
  assert.ok(badHeaders.errors[0].includes('Missing required CSV column'));

  const mixed = importCsv(
    'fellow_id,preferred_name,graduation_year,warm_intros_count,is_synthetic\nDEMO-1001,Maya R.,2027,0,true\nDEMO-2001,Bad Row,1900,-5,true\nDEMO-2002,Good Demo,2028,2,true',
    SEED_FELLOWS
  );
  assert.equal(mixed.duplicates.length, 1);
  assert.equal(mixed.errors.length, 1);
  assert.equal(mixed.imported.length, 1);
  assert.equal(mixed.imported[0].fellow_id, 'DEMO-2002');
});

test('exportStaffCsv honors custom Salesforce column mapping', () => {
  const customMap = [
    { internal: 'fellow_id', header: 'SF_Contact_External_ID__c' },
    { internal: 'priority_tier', header: 'Pulse_Priority__c' },
  ];
  const out = exportStaffCsv(SEED_FELLOWS.slice(0, 2), DEFAULT_RULES, customMap);
  assert.ok(out.startsWith('SF_Contact_External_ID__c,Pulse_Priority__c\n'));
  assert.ok(out.includes('DEMO-1001,urgent'));
});

// 6. End-to-End Workflow Test
test('end-to-end workflow: parse -> validate -> queue -> draft -> approve -> outcome -> aggregate', () => {
  const parsed = parseIntake('Name: Riley B. Junior graduating 2027. Finance major. No internship secured. Submitted 14 applications and zero warm introductions.');
  const validated = validateProfile({
    fellow_id: 'DEMO-1099',
    preferred_name: parsed.extracted.preferred_name,
    ...parsed.extracted,
    source_note: 'Test note',
  });
  assert.equal(validated.valid, true);
  const evalRes = evaluateNeeds(validated.normalized, DEFAULT_RULES);
  assert.equal(evalRes.tier, 'urgent');
  const draft = draftIntervention(validated.normalized, evalRes);
  assert.equal(draft.suppressed, false);
  assert.ok(draft.messageDraft.length <= 240);

  const updated = {
    ...validated.normalized,
    approval_status: 'approved',
    approved_message: draft.messageDraft,
    follow_up_status: 'referred',
  };
  const agg = sanitizeAggregate([...SEED_FELLOWS, updated], DEFAULT_RULES, [{ community: 'Finance' }]);
  assert.equal(agg.totalFellows, 9);
  assert.equal(agg.approvedInterventions, 'Suppressed (< 5)');
  assert.equal(agg.warmIntroOutcomes, 'Suppressed (< 5)');
  assert.equal(agg.partnerWarmIntroRequestsCount, 1); // staff-logged partner demand is operational data, shown exactly
});


// Phase 2 regression tests
test('parseIntake flags contradictory secured/not-secured claims for human review', () => {
  const res = parseIntake('Name: Riley B. Class of 2027. Finance major. Has not secured an internship but later says secured a summer internship.');
  assert.equal(res.extracted.internship_status, 'unknown');
  assert.equal(res.reviewRequired, true);
  assert.equal(res.extracted.review_required, true);
  assert.ok(res.extractionConflicts.length > 0);
});

test('interviewing while not yet secured is not treated as a contradiction', () => {
  const res = parseIntake('Class of 2027, Finance major. Has not secured an internship and is interviewing for two roles.');
  assert.equal(res.extracted.internship_status, 'interviewing');
  assert.equal(res.reviewRequired, false);
});

test('outreach drafts avoid assumed Braven relationship, field, or promised service', () => {
  const profile = { ...SEED_FELLOWS[0], major: null, internship_status: 'none', preferred_name: 'Riley B.' };
  const draft = draftIntervention(profile, evaluateNeeds(profile, DEFAULT_RULES));
  assert.equal(draft.suppressed, false);
  assert.ok(!/from Braven|we can provide|we will connect/i.test(draft.messageDraft));
  assert.ok(!/Finance|two warm intros/i.test(draft.messageDraft));
  assert.ok(draft.messageDraft.includes('Riley'));
});

test('demo CSV import rejects unmarked or non-DEMO records', () => {
  const unsafe = importCsv('fellow_id,preferred_name,internship_status\nSTUDENT-123,Alex,none', []);
  assert.equal(unsafe.imported.length, 0);
  assert.ok(unsafe.errors.some((e) => e.includes('Real student records are not accepted')));
});

test('aggregate dimension is fully suppressed when any positive cell is below k', () => {
  const records = [
    ...Array.from({ length: 5 }, (_, i) => ({ ...SEED_FELLOWS[0], fellow_id: `DEMO-A${i}`, campus: 'Campus A', cohort: 'Cohort A' })),
    { ...SEED_FELLOWS[1], fellow_id: 'DEMO-B1', campus: 'Campus B', cohort: 'Cohort B' },
  ];
  const agg = sanitizeAggregate(records, { ...DEFAULT_RULES, smallCellMinSize: 5 });
  assert.equal(agg.dimensionSuppression.campus, true);
  assert.equal(agg.byCampus['Campus A'].count, null);
  assert.equal(agg.byCampus['Campus B'].count, null);
  assert.ok(agg.notice.includes('cannot be worked out by subtraction'));
});

console.log(`\nSummary: ${passed} passed, ${failed} failed (total ${passed + failed})\n`);
if (failed > 0) process.exit(1);

test('filled CSV template row imports successfully', () => {
  const template = 'fellow_id,preferred_name,campus,cohort,graduation_year,major,career_community,internship_status,warm_intros_count,cold_applications_count,last_touchpoint_date,blockers,source_note,follow_up_status,is_synthetic\nDEMO-2001,Example Fellow,Campus,2027 Cohort,2027,Finance,Finance,searching,0,3,2027-01-01,Needs role clarity,Synthetic example note,not_started,true\n';
  const res = importCsv(template, []);
  assert.equal(res.errors.length, 0);
  assert.equal(res.imported.length, 1);
  assert.equal(res.imported[0].is_synthetic, true);
});
