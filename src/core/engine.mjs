// Braven Pulse v2.2.0 core logic.
// One job: show who needs help first, why, and the next step.
// Synthetic cohort of 100 practice Fellows. Drafts are fixed templates, not AI.
// Approving a draft sends nothing.

export const VERSION = '2.2.0';
export const PAGE_SIZE = 25;
export const SMALL_GROUP_MIN = 5;

export function isSynthetic(fellow) {
  return Boolean(
    fellow &&
    fellow.is_synthetic === true &&
    typeof fellow.fellow_id === 'string' &&
    fellow.fellow_id.startsWith('DEMO-')
  );
}

export function addDays(iso, days) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const FIRST_NAMES = [
  'Alex', 'Bailey', 'Cameron', 'Dana', 'Ellis', 'Finley', 'Gray', 'Harper',
  'Indigo', 'Jules', 'Kai', 'Logan', 'Micah', 'Noor', 'Oakley', 'Parker',
  'Quinn', 'Reese', 'Skyler', 'Tatum', 'Uma', 'Vale', 'Wren', 'Yael',
  'Zion', 'Amari', 'Blair', 'Cleo', 'Dorian', 'Emery', 'Frankie', 'Gemma',
  'Hollis', 'Imani', 'Jaden', 'Kira', 'Lane', 'Marlowe', 'Nia', 'Omar',
  'Priya', 'Rami', 'Sasha', 'Tariq', 'Umar', 'Vera',
];
const TRACKS = [
  'finance', 'marketing', 'technology', 'healthcare', 'operations',
  'consulting', 'data', 'education', 'media', 'nonprofit',
];

// Each profile: one plain blocker, one plain next-step kind.
// Counts in the 92 generated records: 16/15/14/13/11/9/7/7.
const PROFILES = [
  { blocker: 'No warm introductions', nextKind: 'Ask for introductions', weight: 16,
    why: (t) => `No warm introductions for ${t} roles.`,
    bar: 'Knows target roles and has people to ask',
    stand: (n) => `Searching. ${4 + (n % 14)} applications sent. No introductions.`,
    next: (t) => `Ask 2 people for ${t} introductions` },
  { blocker: 'Unsure which roles to pick', nextKind: 'Pick 5 roles', weight: 15,
    why: (t) => `Unsure which ${t} roles to pick.`,
    bar: 'Has a short list of target roles',
    stand: (n) => `Searching. ${n % 6} applications sent. List is not set.`,
    next: (t) => `Pick 5 ${t} roles to apply to` },
  { blocker: 'No applications yet', nextKind: 'Send first applications', weight: 14,
    why: () => 'No applications yet. Does not know where to start.',
    bar: 'Applies every week',
    stand: () => 'No internship. 0 applications sent.',
    next: (t) => `Send the first 3 ${t} applications` },
  { blocker: 'Applications but no answers', nextKind: 'Apply to new roles', weight: 13,
    why: (t) => `Applications sent, no answers from ${t} roles.`,
    bar: 'Applies to fresh roles every week',
    stand: (n) => `No internship. ${10 + (n % 18)} applications sent. No interviews yet.`,
    next: (t) => `Apply to 5 new ${t} roles this week` },
  { blocker: 'Needs interview practice', nextKind: 'Practice interview', weight: 11,
    why: () => 'Has interviews coming. Needs practice explaining project work.',
    bar: 'Explains project work clearly',
    stand: (n) => `Interviewing for ${1 + (n % 3)} internships. ${1 + (n % 4)} introductions.`,
    next: () => 'Practice explaining one project out loud' },
  { blocker: 'Missing details', nextKind: 'Reply with details', weight: 9,
    why: () => 'Missing internship details. Staff do not know where they stand.',
    bar: 'Staff know where they stand',
    stand: () => 'Missing details. Staff do not know yet.',
    next: () => 'Reply with where you are in the search' },
  { blocker: 'Paused the search', nextKind: 'Make a simple plan', weight: 7,
    why: () => 'Paused the search. Wants help choosing next steps.',
    bar: 'Has a simple plan with dates',
    stand: () => 'Paused. No plan yet.',
    next: () => 'Pick one path and write the first 3 steps' },
  { blocker: 'Resume not ready', nextKind: 'Fix resume', weight: 7,
    why: (t) => `Resume is not ready for ${t} roles.`,
    bar: 'Resume shows results with numbers',
    stand: (n) => `Searching. ${2 + (n % 8)} applications sent. Resume is old.`,
    next: () => 'Fix the resume with results and numbers' },
];

const SEED = [
  { fellow_id: 'DEMO-1006', name: 'Casey L.', blocker: 'Applications but no answers', nextKind: 'Make a target list', why: 'No internship yet. Last check-in was Nov 1.', goal: 'Get a business internship', bar: 'Has a target list and applies every week', stand: 'No internship. 10 applications sent. List is old.', next: 'Make a new list of 10 roles to apply to', due: '2027-01-03', done: false, approved: false, is_synthetic: true },
  { fellow_id: 'DEMO-1001', name: 'Maya R.', blocker: 'No warm introductions', nextKind: 'Ask for introductions', why: 'No warm introductions. Unsure which finance roles to pick.', goal: 'Get a finance internship', bar: 'Knows her target roles and has people to ask', stand: 'No internship. 12 applications sent. No introductions.', next: 'Pick 5 finance roles and ask for 2 introductions', due: '2027-01-05', done: false, approved: false, is_synthetic: true },
  { fellow_id: 'DEMO-1007', name: 'Devon T.', blocker: 'No warm introductions', nextKind: 'Ask for introductions', why: '16 applications, no answers, no warm introductions.', goal: 'Get an audit or finance internship', bar: 'Applies with introductions, not cold only', stand: 'Searching. No interviews yet.', next: 'Ask 2 people for introductions this week', due: '2027-01-06', done: false, approved: false, is_synthetic: true },
  { fellow_id: 'DEMO-1008', name: 'Morgan V.', blocker: 'Paused the search', nextKind: 'Make a simple plan', why: 'Paused the search. Wants help choosing next steps.', goal: 'Restart the internship search', bar: 'Has a simple plan with dates', stand: 'Paused. No plan yet.', next: 'Pick one path and write the first 3 steps', due: '2027-01-08', done: false, approved: false, is_synthetic: true },
  { fellow_id: 'DEMO-1004', name: 'Taylor M.', blocker: 'Missing details', nextKind: 'Reply with details', why: 'Missing internship details.', goal: 'Get a marketing internship', bar: 'Staff know where she stands', stand: 'Missing details. Staff do not know yet.', next: 'Reply with where you are in the search', due: '2027-01-09', done: false, approved: false, is_synthetic: true },
  { fellow_id: 'DEMO-1002', name: 'Jordan K.', blocker: 'Needs interview practice', nextKind: 'Practice interview', why: 'Needs interview practice.', goal: 'Land a tech internship', bar: 'Explains project work clearly', stand: 'Interviewing for 2 internships. 2 introductions.', next: 'Practice explaining one project out loud', due: '2027-01-12', done: false, approved: false, is_synthetic: true },
  { fellow_id: 'DEMO-1003', name: 'Ari S.', blocker: 'Unsure which roles to pick', nextKind: 'Pick 5 roles', why: 'Has not narrowed target roles.', goal: 'Get a healthcare internship', bar: 'Has a short list of target roles', stand: 'Searching. 3 applications sent. 1 introduction.', next: 'Pick 5 healthcare roles to apply to', due: '2027-01-15', done: false, approved: false, is_synthetic: true },
  { fellow_id: 'DEMO-1005', name: 'Sam P.', blocker: 'Doing well', nextKind: 'Say thank you', why: 'Doing well. Internship secured.', goal: 'Start the internship strong', bar: 'Ready for day one', stand: 'Internship secured. 3 introductions.', next: 'Write a thank-you note to your introductions', due: '2027-01-20', done: false, approved: false, is_synthetic: true },
];

// Deterministic synthetic cohort: the 8 named seeds + 92 generated = 100.
// Same input, same cohort, every load. All DEMO- / is_synthetic.
export function makeCohort(today = '2027-01-01') {
  const bag = [];
  PROFILES.forEach((p, i) => { for (let k = 0; k < p.weight; k++) bag.push(i); });
  const generated = [];
  for (let i = 0; i < 92; i++) {
    const profile = PROFILES[bag[(i * 37) % bag.length]];
    const track = TRACKS[(i * 3) % TRACKS.length];
    const first = FIRST_NAMES[i % FIRST_NAMES.length];
    const initial = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[(i * 7 + Math.floor(i / FIRST_NAMES.length) * 11) % 26];
    generated.push({
      fellow_id: 'DEMO-' + (1101 + i),
      name: `${first} ${initial}.`,
      blocker: profile.blocker,
      nextKind: profile.nextKind,
      why: profile.why(track),
      goal: i % 4 === 3 ? `Get a strong first job in ${track}` : `Get a ${track} internship`,
      bar: profile.bar,
      stand: profile.stand(i),
      next: profile.next(track),
      due: addDays(today, ((i * 13) % 35) - 4),
      done: i % 11 === 10,
      approved: i % 5 === 0,
      is_synthetic: true,
    });
  }
  return [...structuredClone(SEED), ...generated];
}

function topCounts(fellows, field, limit = 4) {
  const counts = new Map();
  for (const f of fellows) {
    if (f.done) continue;
    const label = f[field];
    if (!label) continue;
    counts.set(label, (counts.get(label) || 0) + 1);
  }
  // Small groups stay hidden: never show a group under 5.
  return [...counts.entries()]
    .filter(([, count]) => count >= SMALL_GROUP_MIN)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([label, count]) => ({ label, count }));
}

// Plain trends for the one page. No reports page, no charts.
export function trends(fellows, today = '2027-01-01') {
  const open = fellows.filter((f) => !f.done);
  return {
    total: fellows.length,
    done: fellows.length - open.length,
    overdue: open.filter((f) => f.due && f.due < today).length,
    dueThisWeek: open.filter((f) => f.due && f.due >= today && f.due <= addDays(today, 7)).length,
    topBlockers: topCounts(fellows, 'blocker'),
    topNextSteps: topCounts(fellows, 'nextKind'),
  };
}

// Render one page of the list at a time so 100 people stay fast.
export function pageOf(list, shown = PAGE_SIZE) {
  return list.slice(0, Math.max(PAGE_SIZE, shown));
}

// Lower need score = needs help sooner. Done people go last.
export function needScore(fellow, today = '2027-01-01') {
  if (!fellow || fellow.done) return 999;
  let score = 50;
  const due = fellow.due || '';
  if (due && due < today) score -= 30;
  else if (due && due <= addDays(today, 7)) score -= 15;
  if (fellow.stand && /no internship|no applications|paused|missing/i.test(fellow.stand)) score -= 10;
  if (fellow.why && /no warm|no introduction|unsure|missing/i.test(fellow.why)) score -= 5;
  return score;
}

export function sortByNeed(fellows, today = '2027-01-01') {
  return [...fellows].sort((a, b) => {
    const diff = needScore(a, today) - needScore(b, today);
    if (diff !== 0) return diff;
    return String(a.due || '9999').localeCompare(String(b.due || '9999'));
  });
}

export function searchFellows(fellows, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [...fellows];
  return fellows.filter((f) =>
    [f.name, f.why, f.goal, f.next, f.blocker].join(' ').toLowerCase().includes(q)
  );
}

export function formatDue(iso) {
  if (!iso) return 'this week';
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
}

// Fixed template. Not AI. Staff check it, edit it, approve or copy it.
export function makeTemplate(fellow) {
  const first = String(fellow.name || 'there').split(' ')[0];
  return `Hi ${first}, checking in. Your next step is: ${fellow.next}. Can we get that done by ${formatDue(fellow.due)}? Reply here and tell me how it goes.`;
}

export function validateNote({ name, note, next, due }) {
  const errors = [];
  if (!String(name || '').trim()) errors.push('Write the name.');
  if (!String(note || '').trim()) errors.push('Write the note.');
  if (!String(next || '').trim()) errors.push('Write the next step.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(due || ''))) errors.push('Pick a due date.');
  return errors;
}

export function addFellow(fellows, input) {
  const errors = validateNote(input);
  if (errors.length) return { errors, fellow: null };
  let n = 1001;
  while (fellows.some((f) => f.fellow_id === 'DEMO-' + n)) n++;
  const fellow = {
    fellow_id: 'DEMO-' + n,
    name: String(input.name).trim(),
    blocker: 'Missing details',
    nextKind: 'Other next step',
    why: String(input.note).trim(),
    goal: String(input.goal || 'Get a strong first job').trim(),
    bar: String(input.bar || 'Ready to apply and interview well').trim(),
    stand: String(input.stand || 'Just added. Staff check the note.').trim(),
    next: String(input.next).trim(),
    due: input.due,
    done: false,
    approved: false,
    is_synthetic: true,
  };
  return { errors: [], fellow };
}

export function markDone(fellows, id) {
  return fellows.map((f) => (f.fellow_id === id ? { ...f, done: true } : f));
}

export function undoDone(fellows, id) {
  return fellows.map((f) => (f.fellow_id === id ? { ...f, done: false } : f));
}
