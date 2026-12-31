// Braven Pulse — Core Domain Engine (Pure, Deterministic, Testable)
// Independent prototype concept for Braven Chicago. Synthetic demo data only.

export const ALLOWED_INTERNSHIP_STATUS = ['secured', 'interviewing', 'searching', 'none', 'unknown'];

export const ALLOWED_FOLLOW_UP_STATUS = [
  'not_started',
  'contacted',
  'replied',
  'referred',
  'internship_lead',
  'interview',
  'internship_secured',
  'closed',
  'unknown',
];

export const ALLOWED_CAREER_COMMUNITIES = [
  'Finance',
  'Technology',
  'Healthcare',
  'Business & Operations',
  'Public Policy & Law',
  'Education & Nonprofit',
  'Unknown',
];

export const ALLOWED_TIERS = [
  'human_review_required',
  'urgent',
  'watchlist',
  'routine_follow_up',
  'ready_next_step',
];

export const DEFAULT_RULES = {
  urgentGradYearMax: 2027,
  coldAppWatchlistThreshold: 10,
  staleTouchpointDays: 30,
  smallCellMinSize: 5,
  referenceDate: '2026-12-31',
};

export const DEFAULT_CSV_MAPPING = [
  { internal: 'fellow_id', header: 'fellow_id' },
  { internal: 'preferred_name', header: 'preferred_name' },
  { internal: 'campus', header: 'campus' },
  { internal: 'cohort', header: 'cohort' },
  { internal: 'graduation_year', header: 'graduation_year' },
  { internal: 'major', header: 'major' },
  { internal: 'career_community', header: 'career_community' },
  { internal: 'internship_status', header: 'internship_status' },
  { internal: 'warm_intros_count', header: 'warm_intros_count' },
  { internal: 'cold_applications_count', header: 'cold_applications_count' },
  { internal: 'last_touchpoint_date', header: 'last_touchpoint_date' },
  { internal: 'blockers', header: 'blockers' },
  { internal: 'priority_tier', header: 'priority_tier' },
  { internal: 'follow_up_status', header: 'follow_up_status' },
  { internal: 'approval_status', header: 'approval_status' },
];

export const SEED_FELLOWS = [
  {
    fellow_id: 'DEMO-1001',
    preferred_name: 'Maya R.',
    campus: 'Chicago Demo Campus',
    cohort: '2027 Demo Cohort',
    graduation_year: 2027,
    major: 'Finance',
    career_community: 'Finance',
    internship_status: 'none',
    warm_intros_count: 0,
    cold_applications_count: 12,
    last_touchpoint_date: '2026-12-10',
    blockers: ['No warm introductions', 'Unsure which finance roles to target'],
    source_note: 'Junior graduating 2027. Finance major. Has not secured an internship. Submitted 12 applications and has no warm introductions. Unsure which roles to target.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: false,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
  {
    fellow_id: 'DEMO-1002',
    preferred_name: 'Jordan K.',
    campus: 'Chicago Demo Campus',
    cohort: '2027 Demo Cohort',
    graduation_year: 2027,
    major: 'Computer Science',
    career_community: 'Technology',
    internship_status: 'interviewing',
    warm_intros_count: 2,
    cold_applications_count: 5,
    last_touchpoint_date: '2026-12-18',
    blockers: ['Needs interview practice'],
    source_note: 'Senior graduating 2027. Computer Science. Interviewing for two internships. Two warm introductions. Wants practice explaining project work.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: false,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
  {
    fellow_id: 'DEMO-1003',
    preferred_name: 'Ari S.',
    campus: 'Chicago Demo Campus',
    cohort: '2028 Demo Cohort',
    graduation_year: 2028,
    major: 'Public Health',
    career_community: 'Healthcare',
    internship_status: 'searching',
    warm_intros_count: 1,
    cold_applications_count: 3,
    last_touchpoint_date: '2026-12-15',
    blockers: ['Needs role clarity'],
    source_note: 'Sophomore graduating 2028, Public Health. Searching for a summer internship. One warm introduction. Has not narrowed target roles.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: false,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
  {
    fellow_id: 'DEMO-1004',
    preferred_name: 'Taylor M.',
    campus: 'Chicago Demo Campus',
    cohort: '2027 Demo Cohort',
    graduation_year: 2027,
    major: 'Marketing',
    career_community: 'Business & Operations',
    internship_status: 'unknown',
    warm_intros_count: null,
    cold_applications_count: null,
    last_touchpoint_date: null,
    blockers: ['Missing internship details'],
    source_note: 'Taylor is exploring marketing roles. Check in went well; needs help identifying next steps.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: false,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
  {
    fellow_id: 'DEMO-1005',
    preferred_name: 'Sam P.',
    campus: 'Chicago Demo Campus',
    cohort: '2028 Demo Cohort',
    graduation_year: 2028,
    major: 'Economics',
    career_community: 'Finance',
    internship_status: 'secured',
    warm_intros_count: 3,
    cold_applications_count: 8,
    last_touchpoint_date: '2026-12-20',
    blockers: [],
    source_note: 'Sophomore graduating 2028, Economics. Secured a summer internship. Three warm introductions and eight applications.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: false,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
  {
    fellow_id: 'DEMO-1006',
    preferred_name: 'Casey L.',
    campus: 'Chicago Demo Campus',
    cohort: '2027 Demo Cohort',
    graduation_year: 2027,
    major: 'Business Administration',
    career_community: 'Business & Operations',
    internship_status: 'none',
    warm_intros_count: 1,
    cold_applications_count: 10,
    last_touchpoint_date: '2026-11-01',
    blockers: ['Needs updated target list'],
    source_note: 'Senior graduating 2027, Business Administration. No internship secured. One warm introduction. Ten applications. Last staff check-in was November 1.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: false,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
  {
    fellow_id: 'DEMO-1007',
    preferred_name: 'Devon T.',
    campus: 'BravenX Chicago Demo',
    cohort: '2027 Demo Cohort',
    graduation_year: 2027,
    major: 'Accounting',
    career_community: 'Finance',
    internship_status: 'searching',
    warm_intros_count: 0,
    cold_applications_count: 16,
    last_touchpoint_date: '2026-12-08',
    blockers: ['High cold applications with no responses', 'No warm introductions'],
    source_note: 'Junior graduating 2027, Accounting major. Searching for summer audit or finance internships. Submitted 16 cold applications with zero warm introductions and no interviews yet.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: false,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
  {
    fellow_id: 'DEMO-1008',
    preferred_name: 'Morgan V.',
    campus: 'BravenX Chicago Demo',
    cohort: '2027 Demo Cohort',
    graduation_year: 2027,
    major: 'Data Science',
    career_community: 'Technology',
    internship_status: 'none',
    warm_intros_count: null,
    cold_applications_count: null,
    last_touchpoint_date: '2026-12-22',
    blockers: ['Personal housing stability concern flagged for staff'],
    source_note: 'Junior graduating 2027, Data Science. Mentioned facing an eviction notice and housing instability this month; paused internship search. Flagged for direct human staff support.',
    follow_up_status: 'not_started',
    approval_status: 'pending',
    approved_message: '',
    override_tier: null,
    override_reason: '',
    possible_safety_concern: true,
    is_synthetic: true,
    last_updated: '2026-12-31T09:00:00Z',
  },
];

const WORD_NUMBERS = {
  zero: 0, no: 0, none: 0, one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
  fifteen: 15, twenty: 20,
};

const MAJOR_MAP = [
  { pattern: /\bcomputer science\b|\bcs major\b/i, major: 'Computer Science', community: 'Technology' },
  { pattern: /\bdata science\b|\bdata analytics\b/i, major: 'Data Science', community: 'Technology' },
  { pattern: /\binformation systems\b|\binformation technology\b/i, major: 'Information Systems', community: 'Technology' },
  { pattern: /\bfinance\b/i, major: 'Finance', community: 'Finance' },
  { pattern: /\beconomics\b|\becon\b/i, major: 'Economics', community: 'Finance' },
  { pattern: /\baccounting\b/i, major: 'Accounting', community: 'Finance' },
  { pattern: /\bpublic health\b/i, major: 'Public Health', community: 'Healthcare' },
  { pattern: /\bnursing\b/i, major: 'Nursing', community: 'Healthcare' },
  { pattern: /\bbiology\b|\bpre-?med\b|\bhealthcare\b/i, major: 'Biology / Healthcare', community: 'Healthcare' },
  { pattern: /\bmarketing\b/i, major: 'Marketing', community: 'Business & Operations' },
  { pattern: /\bbusiness administration\b|\bbusiness\b/i, major: 'Business Administration', community: 'Business & Operations' },
  { pattern: /\bsupply chain\b|\boperations\b/i, major: 'Operations & Supply Chain', community: 'Business & Operations' },
  { pattern: /\bpolitical science\b|\bpublic policy\b/i, major: 'Public Policy', community: 'Public Policy & Law' },
  { pattern: /\beducation\b/i, major: 'Education', community: 'Education & Nonprofit' },
];

const SAFETY_PATTERNS = [
  /\beviction\b/i,
  /\bhomeless(ness)?\b/i,
  /\bhousing instability\b/i,
  /\bunsafe\b/i,
  /\bcrisis\b/i,
  /\bself[- ]?harm\b/i,
  /\bsuicid/i,
  /\bdomestic violence\b/i,
  /\bemergency\b/i,
  /\bfood insecur/i,
];

function parseCountToken(token) {
  if (token == null) return null;
  const cleaned = String(token).trim().toLowerCase();
  if (/^\d+$/.test(cleaned)) return parseInt(cleaned, 10);
  if (Object.prototype.hasOwnProperty.call(WORD_NUMBERS, cleaned)) return WORD_NUMBERS[cleaned];
  return null;
}

/**
 * Extract ONLY explicitly stated facts from messy check-in text.
 * Unknown values stay null / 'unknown' — NEVER guessed or defaulted to 0.
 */
export function parseIntake(rawText) {
  const text = String(rawText || '').trim();
  const evidence = {};
  const missingInfo = [];
  const extractionConflicts = [];
  let reviewRequired = false;

  if (!text) {
    return {
      extracted: {
        preferred_name: null,
        graduation_year: null,
        major: null,
        career_community: 'Unknown',
        internship_status: 'unknown',
        warm_intros_count: null,
        cold_applications_count: null,
        last_touchpoint_date: null,
        blockers: [],
        possible_safety_concern: false,
        extraction_conflicts: [],
        review_required: false,
      },
      evidence: {},
      extractionConflicts: [],
      reviewRequired: false,
      missingInfo: [
        'Preferred name / Fellow ID',
        'Graduation year',
        'Major or target career field',
        'Current internship status',
        'Number of warm introductions',
      ],
      confidence: 'low',
    };
  }

  // 1. Preferred name (only if explicitly labeled like "Name: X" or "Fellow: X")
  let preferred_name = null;
  const nameLabel = text.match(/(?:name|fellow|student)\s*:\s*([A-Z][a-z]+(?:\s+[A-Z]\.?)?)/i);
  if (nameLabel) {
    preferred_name = nameLabel[1].trim();
    evidence.preferred_name = nameLabel[0].trim();
  }

  // 2. Graduation year (explicit 4-digit year 2025-2032)
  let graduation_year = null;
  const gradMatch = text.match(/(?:graduating|class of|grad year|graduation|cohort)\s*[:of\s]*?(202[5-9]|203[0-2])\b/i)
    || text.match(/\b(202[6-9]|203[0-2])\s*(?:grad|cohort|graduate)\b/i);
  if (gradMatch) {
    graduation_year = parseInt(gradMatch[1], 10);
    evidence.graduation_year = gradMatch[0].trim();
  } else {
    missingInfo.push('Confirm expected graduation year');
  }

  // 3. Major & Career Community
  let major = null;
  let career_community = 'Unknown';
  for (const item of MAJOR_MAP) {
    const m = text.match(item.pattern);
    if (m) {
      major = item.major;
      career_community = item.community;
      evidence.major = m[0];
      evidence.career_community = `Mapped from stated field "${m[0]}"`;
      break;
    }
  }
  if (!major) {
    missingInfo.push('Confirm major or target career community');
  }

  // 4. Internship status: detect contradictory mutually exclusive claims.
  const negativeSecuredMatch = text.match(/\b(?:has not secured|have not secured|not secured|no internship secured|haven't secured|hasn't secured)\b/i);
  const positiveSecuredMatch = text.match(/(?<!not )\b(?:secured|accepted|landed|got)\s+(?:a\s+|an\s+)?(?:summer\s+)?internship\b/i);
  const interviewingMatch = text.match(/\binterviewing\s+(?:for|at|with)\b|\bfinal round\b|\bupcoming interview/i);
  const searchingMatch = text.match(/\b(?:searching for|looking for|actively applying|applying for)\s+(?:a\s+|an\s+)?(?:summer\s+)?internship\b/i);
  let internship_status = 'unknown';
  if (negativeSecuredMatch && positiveSecuredMatch) {
    extractionConflicts.push('The note contains both a statement that an internship is not secured and a statement that one is secured. Confirm the current status.');
    evidence.internship_status = [negativeSecuredMatch[0], positiveSecuredMatch[0]];
    reviewRequired = true;
    missingInfo.push('Resolve conflicting internship-status statements');
  } else if (positiveSecuredMatch) {
    internship_status = 'secured';
    evidence.internship_status = positiveSecuredMatch[0];
  } else if (interviewingMatch) {
    internship_status = 'interviewing';
    evidence.internship_status = interviewingMatch[0];
  } else if (searchingMatch) {
    internship_status = 'searching';
    evidence.internship_status = searchingMatch[0];
  } else if (negativeSecuredMatch || /\b(?:no internship|without an internship|0 internships|zero internships)\b/i.test(text)) {
    internship_status = 'none';
    evidence.internship_status = negativeSecuredMatch?.[0] || text.match(/\b(?:no internship|without an internship|0 internships|zero internships)\b/i)[0];
  } else {
    missingInfo.push('Confirm current internship status (secured / interviewing / searching / none)');
  }

  // 5. Warm introductions count (unknown stays null, never 0)
  let warm_intros_count = null;
  const warmMatch =
    text.match(/\b(\d+|zero|no|none|one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:warm\s+)?(?:introductions?|intros?|referrals?)\b/i)
    || text.match(/\bwarm\s+(?:introductions?|intros?)\s*[:=]\s*(\d+|zero|none)\b/i);
  if (warmMatch) {
    const parsed = parseCountToken(warmMatch[1]);
    if (parsed !== null) {
      warm_intros_count = parsed;
      evidence.warm_intros_count = warmMatch[0].trim();
    }
  } else {
    missingInfo.push('Ask how many warm introductions or alum/employer coffee chats are completed');
  }

  // 6. Cold applications count (unknown stays null)
  let cold_applications_count = null;
  const appMatch =
    text.match(/\b(\d+|zero|no|none|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty)\s+(?:cold\s+)?(?:online\s+)?applications?\b/i)
    || text.match(/\bsubmitted\s+(\d+)\s+(?:cold\s+)?(?:apps?|applications?)\b/i)
    || text.match(/\bapplications?\s*[:=]\s*(\d+)\b/i);
  if (appMatch) {
    const parsed = parseCountToken(appMatch[1]);
    if (parsed !== null) {
      cold_applications_count = parsed;
      evidence.cold_applications_count = appMatch[0].trim();
    }
  } else {
    missingInfo.push('Ask approximate number of applications submitted so far');
  }

  // 7. Last touchpoint date (ISO date or explicit Month Day)
  let last_touchpoint_date = null;
  const isoDate = text.match(/\b(202[4-9]-\d{2}-\d{2})\b/);
  if (isoDate) {
    last_touchpoint_date = isoDate[1];
    evidence.last_touchpoint_date = isoDate[0];
  } else {
    const monthNames = {
      jan: '01', january: '01', feb: '02', february: '02', mar: '03', march: '03',
      apr: '04', april: '04', may: '05', jun: '06', june: '06', jul: '07', july: '07',
      aug: '08', august: '08', sep: '09', sept: '09', september: '09', oct: '10', october: '10',
      nov: '11', november: '11', dec: '12', december: '12',
    };
    const mdMatch = text.match(/\b(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t|tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+(\d{1,2})(?:,?\s*(202[4-9]))?\b/i);
    if (mdMatch) {
      const mm = monthNames[mdMatch[1].toLowerCase()];
      const dd = String(parseInt(mdMatch[2], 10)).padStart(2, '0');
      const yyyy = mdMatch[3] || '2026';
      last_touchpoint_date = `${yyyy}-${mm}-${dd}`;
      evidence.last_touchpoint_date = mdMatch[0];
    }
  }

  // 8. Blockers (explicit phrases)
  const blockers = [];
  const blockerRules = [
    { re: /\b(?:no|zero)\s+warm\s+(?:introductions?|intros?|referrals?)\b/i, label: 'No warm introductions' },
    { re: /\bunsure\s+(?:which|what)\s+roles|has not narrowed|role clarity|target list\b/i, label: 'Needs target role clarity' },
    { re: /\binterview\s+practice|practice explaining|mock interview\b/i, label: 'Needs interview practice' },
    { re: /\bresume\b.*(?:help|review|tailor|update)|(?:help|review|tailor|update).*\bresume\b/i, label: 'Needs resume review' },
    { re: /\bno responses?|no interviews? yet|ghosted\b/i, label: 'Low response rate on applications' },
    { re: /\bnext steps\b/i, label: 'Needs clear next-step plan' },
  ];
  for (const b of blockerRules) {
    if (b.re.test(text)) blockers.push(b.label);
  }

  // 9. Possible safety/distress concern (NO diagnosis — flags human review only)
  let possible_safety_concern = false;
  for (const sp of SAFETY_PATTERNS) {
    const sm = text.match(sp);
    if (sm) {
      possible_safety_concern = true;
      evidence.possible_safety_concern = `Flagged for human staff review ("${sm[0]}")`;
      blockers.push('Possible personal/safety support need — direct human review');
      break;
    }
  }

  // Confidence based strictly on how many core fields were explicitly stated
  const coreFound = [
    graduation_year !== null,
    major !== null,
    internship_status !== 'unknown',
    warm_intros_count !== null,
  ].filter(Boolean).length;

  const confidence = coreFound >= 4 ? 'high' : coreFound >= 2 ? 'medium' : 'low';

  return {
    extracted: {
      preferred_name,
      graduation_year,
      major,
      career_community,
      internship_status,
      warm_intros_count,
      cold_applications_count,
      last_touchpoint_date,
      blockers: Array.from(new Set(blockers)),
      possible_safety_concern,
      extraction_conflicts: extractionConflicts,
      review_required: reviewRequired,
    },
    evidence,
    missingInfo,
    extractionConflicts,
    reviewRequired,
    confidence,
  };
}

/**
 * Validate Fellow profile schema and allowed values.
 */
export function validateProfile(profile) {
  const errors = [];
  const warnings = [];

  const fellow_id = String(profile?.fellow_id || '').trim();
  const preferred_name = String(profile?.preferred_name || '').trim();

  if (!fellow_id) errors.push('Fellow ID is required (use a synthetic ID like DEMO-1009).');
  if (!preferred_name) errors.push('Preferred name is required (use a synthetic demo name).');

  let graduation_year = profile?.graduation_year;
  if (graduation_year === '' || graduation_year === undefined || graduation_year === null) {
    graduation_year = null;
    warnings.push('Graduation year is unknown — will remain "Not provided".');
  } else {
    const yr = Number(graduation_year);
    if (!Number.isInteger(yr) || yr < 2024 || yr > 2033) {
      errors.push('Graduation year must be a valid 4-digit year between 2024 and 2033 (or left blank).');
    } else {
      graduation_year = yr;
    }
  }

  const internship_status = ALLOWED_INTERNSHIP_STATUS.includes(profile?.internship_status)
    ? profile.internship_status
    : 'unknown';

  const follow_up_status = ALLOWED_FOLLOW_UP_STATUS.includes(profile?.follow_up_status)
    ? profile.follow_up_status
    : 'not_started';

  const career_community = ALLOWED_CAREER_COMMUNITIES.includes(profile?.career_community)
    ? profile.career_community
    : 'Unknown';

  const parseOptionalInt = (val, label) => {
    if (val === '' || val === null || val === undefined) return null;
    const n = Number(val);
    if (!Number.isInteger(n) || n < 0 || n > 5000) {
      errors.push(`${label} must be a non-negative whole number or blank.`);
      return null;
    }
    return n;
  };

  const warm_intros_count = parseOptionalInt(profile?.warm_intros_count, 'Warm introductions');
  const cold_applications_count = parseOptionalInt(profile?.cold_applications_count, 'Cold applications');

  let last_touchpoint_date = profile?.last_touchpoint_date ? String(profile.last_touchpoint_date).trim() : null;
  if (last_touchpoint_date && !/^\d{4}-\d{2}-\d{2}$/.test(last_touchpoint_date)) {
    errors.push('Last touchpoint date must use YYYY-MM-DD format or be left blank.');
  }

  const blockers = Array.isArray(profile?.blockers)
    ? profile.blockers.map((b) => String(b).trim()).filter(Boolean)
    : typeof profile?.blockers === 'string'
      ? profile.blockers.split(';').map((b) => b.trim()).filter(Boolean)
      : [];

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    normalized: {
      fellow_id,
      preferred_name,
      campus: String(profile?.campus || 'Chicago Demo Campus').trim(),
      cohort: String(profile?.cohort || (graduation_year ? `${graduation_year} Demo Cohort` : 'Unassigned Cohort')).trim(),
      graduation_year,
      major: profile?.major ? String(profile.major).trim() : null,
      career_community,
      internship_status,
      warm_intros_count,
      cold_applications_count,
      last_touchpoint_date,
      blockers,
      source_note: String(profile?.source_note || '').trim(),
      follow_up_status,
      approval_status: profile?.approval_status || 'pending',
      approved_message: String(profile?.approved_message || ''),
      override_tier: ALLOWED_TIERS.includes(profile?.override_tier) ? profile.override_tier : null,
      override_reason: String(profile?.override_reason || '').trim(),
      possible_safety_concern: Boolean(profile?.possible_safety_concern),
      is_synthetic: profile?.is_synthetic === true,
      last_updated: profile?.last_updated || new Date().toISOString(),
    },
  };
}

/**
 * Detect likely duplicates without silently merging.
 */
export function findDuplicates(candidate, existingFellows) {
  const candId = String(candidate?.fellow_id || '').trim().toLowerCase();
  const candName = String(candidate?.preferred_name || '').trim().toLowerCase();
  const candCohort = String(candidate?.cohort || '').trim().toLowerCase();

  for (const f of existingFellows || []) {
    if (candId && String(f.fellow_id || '').trim().toLowerCase() === candId) {
      return { hasDuplicate: true, matchType: 'exact_id', matchedFellow: f };
    }
    if (
      candName &&
      String(f.preferred_name || '').trim().toLowerCase() === candName &&
      candCohort &&
      String(f.cohort || '').trim().toLowerCase() === candCohort
    ) {
      return { hasDuplicate: true, matchType: 'name_and_cohort', matchedFellow: f };
    }
  }
  return { hasDuplicate: false, matchType: null, matchedFellow: null };
}

function daysBetween(isoA, isoB) {
  if (!isoA || !isoB) return null;
  const a = Date.parse(isoA);
  const b = Date.parse(isoB);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return Math.floor((b - a) / (1000 * 60 * 60 * 24));
}

const TIER_RANK = {
  human_review_required: 0,
  urgent: 1,
  watchlist: 2,
  routine_follow_up: 3,
  ready_next_step: 4,
};

/**
 * Deterministic, explainable needs prioritization.
 * Unknown values are NEVER treated as 0 and NEVER trigger a negative score.
 */
export function evaluateNeeds(profile, rules = DEFAULT_RULES) {
  const cfg = { ...DEFAULT_RULES, ...(rules || {}) };
  const reasons = [];
  const missingQuestions = [];

  if (profile.graduation_year === null || profile.graduation_year === undefined) {
    missingQuestions.push('Confirm expected graduation year.');
  }
  if (!profile.major) {
    missingQuestions.push('Confirm major or target career community.');
  }
  if (!profile.internship_status || profile.internship_status === 'unknown') {
    missingQuestions.push('Confirm current internship status.');
  }
  if (profile.warm_intros_count === null || profile.warm_intros_count === undefined) {
    missingQuestions.push('Confirm count of warm introductions (unknown is not treated as 0).');
  }
  if (profile.cold_applications_count === null || profile.cold_applications_count === undefined) {
    missingQuestions.push('Confirm approximate number of submitted applications.');
  }

  const daysStale = daysBetween(profile.last_touchpoint_date, cfg.referenceDate);
  const isStale = daysStale !== null && daysStale >= cfg.staleTouchpointDays;

  let computedTier = 'routine_follow_up';
  let suppressAutoDraft = false;

  if (profile.possible_safety_concern) {
    computedTier = 'human_review_required';
    suppressAutoDraft = true;
    reasons.push('Possible personal or safety support concern flagged in note — requires direct human staff review; automated outreach drafting is suppressed.');
  } else if (
    profile.graduation_year !== null &&
    profile.graduation_year <= cfg.urgentGradYearMax &&
    profile.internship_status === 'none' &&
    profile.warm_intros_count === 0
  ) {
    computedTier = 'urgent';
    reasons.push(`Confirmed Class of ${profile.graduation_year} Fellow with no internship secured and 0 warm introductions (illustrative urgent threshold: grad year <= ${cfg.urgentGradYearMax}).`);
  } else if (
    profile.graduation_year !== null &&
    profile.graduation_year <= cfg.urgentGradYearMax &&
    profile.internship_status === 'none' &&
    isStale
  ) {
    computedTier = 'urgent';
    reasons.push(`Confirmed Class of ${profile.graduation_year} Fellow with no internship secured and ${daysStale} days since last recorded touchpoint (threshold: ${cfg.staleTouchpointDays} days).`);
  } else if (
    profile.cold_applications_count !== null &&
    profile.cold_applications_count >= cfg.coldAppWatchlistThreshold &&
    profile.warm_intros_count === 0 &&
    profile.internship_status !== 'secured'
  ) {
    computedTier = 'watchlist';
    reasons.push(`Confirmed ${profile.cold_applications_count} applications submitted with 0 warm introductions (watchlist threshold: >= ${cfg.coldAppWatchlistThreshold} applications).`);
  } else if (isStale && profile.internship_status !== 'secured') {
    computedTier = 'watchlist';
    reasons.push(`${daysStale} days since last recorded touchpoint (threshold: ${cfg.staleTouchpointDays} days) without a secured internship.`);
  } else if (
    profile.internship_status === 'secured' ||
    (profile.internship_status === 'interviewing' && (profile.warm_intros_count ?? 0) >= 1)
  ) {
    computedTier = 'ready_next_step';
    reasons.push(
      profile.internship_status === 'secured'
        ? 'Internship confirmed secured — ready for career progression or peer mentoring check-in.'
        : `Actively interviewing with ${profile.warm_intros_count} warm introduction(s) — focus on interview conversion.`
    );
  } else {
    computedTier = 'routine_follow_up';
    if (missingQuestions.length > 0) {
      reasons.push(`Missing key intake details (${missingQuestions.length} open question(s)) — routed for routine clarification, not penalized.`);
    } else {
      reasons.push('Active search underway with no urgent risk trigger met — maintain standard check-in cadence.');
    }
  }

  const isOverridden = Boolean(profile.override_tier && ALLOWED_TIERS.includes(profile.override_tier));
  const tier = isOverridden ? profile.override_tier : computedTier;
  if (tier === 'human_review_required') suppressAutoDraft = true;

  if (isOverridden) {
    reasons.unshift(`Staff override applied (${tier.replace(/_/g, ' ')}): ${profile.override_reason || 'No override note provided'}.`);
  }

  return {
    tier,
    computedTier,
    isOverridden,
    overrideReason: profile.override_reason || '',
    priorityRank: TIER_RANK[tier] ?? 3,
    reasons,
    missingQuestions,
    daysSinceTouchpoint: daysStale,
    suppressAutoDraft,
  };
}

/**
 * Draft short message (<240 chars) and concise coach briefing from CONFIRMED facts only.
 */
export function draftIntervention(profile, evaluation) {
  if (evaluation.suppressAutoDraft) {
    return { suppressed: true, messageDraft: '', coachBrief: [
      'A possible personal or safety concern was flagged. This is not a diagnosis.',
      'Use the organization’s approved human-support procedure; do not send an automated nudge.',
      'Keep sensitive details limited to staff who need them.',
    ] };
  }
  const firstName = String(profile.preferred_name || '').trim().split(/\s+/)[0];
  const greeting = firstName ? `Hi ${firstName},` : 'Hello,';
  const confirmed = [];
  if (profile.internship_status === 'none') confirmed.push('your notes indicate that an internship is not yet secured');
  if (profile.internship_status === 'interviewing') confirmed.push('your notes indicate that you are interviewing');
  if (profile.internship_status === 'searching') confirmed.push('your notes indicate that you are looking for an internship');
  if (profile.internship_status === 'secured') confirmed.push('your notes indicate that you have secured an internship');
  let ask = 'Would it be useful to discuss a next step?';
  if (evaluation.tier === 'urgent') ask = 'Would you like to discuss what support or next step would be useful?';
  else if (evaluation.tier === 'watchlist') ask = 'Would a check-in about your next step be useful?';
  else if (evaluation.tier === 'ready_next_step') ask = 'Would a check-in about preparing for the next stage be useful?';
  const factSentence = confirmed.length ? `${confirmed[0]}. ` : '';
  const messageDraft = `${greeting} I wanted to check in. ${factSentence}${ask}`.slice(0, 240);
  const coachBrief = [
    `Confirmed status: ${profile.internship_status === 'unknown' ? 'Not provided' : profile.internship_status}.`,
    profile.major ? `Recorded major: ${profile.major}.` : 'Major or target field: not provided.',
    profile.blockers?.length ? `Recorded support needs: ${profile.blockers.join('; ')}.` : 'No explicit support blocker recorded.',
    evaluation.missingQuestions?.length ? `Clarify: ${evaluation.missingQuestions[0]}` : 'Ask the Fellow what support would be useful before proposing a specific intervention.',
  ];
  return { suppressed: false, messageDraft, coachBrief };
}

/**
 * Small-cell suppression to reduce re-identification risk.
 */
export function suppressSmallCells(countsMap, minGroupSize = 5) {
  const minSize = Math.max(1, Number(minGroupSize) || 5);
  const result = {};
  let suppressedCount = 0;
  for (const [key, value] of Object.entries(countsMap || {})) {
    const count = Number(value) || 0;
    if (count > 0 && count < minSize) {
      result[key] = { count: null, suppressed: true, display: `< ${minSize} (suppressed)` };
      suppressedCount += 1;
    } else {
      result[key] = { count, suppressed: false, display: String(count) };
    }
  }
  return { cells: result, suppressedCount, minGroupSize: minSize };
}

/**
 * Strict ALLOWLIST-ONLY aggregate sanitizer.
 * Physically omits fellow_id, preferred_name, source_note, blockers raw text, emails, phones, and individual risk flags.
 */
export function sanitizeAggregate(fellows, rules = DEFAULT_RULES, partnerRequests = []) {
  const minSize = Math.max(5, Number(rules?.smallCellMinSize) || 5);
  const list = Array.isArray(fellows) ? fellows : [];
  const byCampusRaw = {}, byCohortRaw = {}, byCommunityRaw = {};
  const pipelineRaw = { secured: 0, interviewing: 0, searching: 0, none: 0, unknown: 0 };
  const followUpRaw = {};
  const blockerCatRaw = {
    'Warm network / referral gap': 0, 'Role clarity / targeting': 0,
    'Interview & story prep': 0, 'Missing intake details': 0, 'Other / general follow-up': 0,
  };
  let approvedInterventions = 0, completedFollowUps = 0, warmIntroOutcomes = 0;
  for (const f of list) {
    const campus = f.campus || 'Unassigned Campus', cohort = f.cohort || 'Unassigned Cohort';
    const comm = ALLOWED_CAREER_COMMUNITIES.includes(f.career_community) ? f.career_community : 'Unknown';
    const status = ALLOWED_INTERNSHIP_STATUS.includes(f.internship_status) ? f.internship_status : 'unknown';
    const fu = ALLOWED_FOLLOW_UP_STATUS.includes(f.follow_up_status) ? f.follow_up_status : 'not_started';
    byCampusRaw[campus] = (byCampusRaw[campus] || 0) + 1;
    byCohortRaw[cohort] = (byCohortRaw[cohort] || 0) + 1;
    byCommunityRaw[comm] = (byCommunityRaw[comm] || 0) + 1;
    pipelineRaw[status] = (pipelineRaw[status] || 0) + 1;
    followUpRaw[fu] = (followUpRaw[fu] || 0) + 1;
    if (f.approval_status === 'approved') approvedInterventions += 1;
    if (fu !== 'not_started' && fu !== 'unknown') completedFollowUps += 1;
    if (['referred', 'internship_lead', 'interview', 'internship_secured'].includes(fu)) warmIntroOutcomes += 1;
    const categoriesForFellow = new Set();
    for (const b of f.blockers || []) {
      const low = String(b).toLowerCase();
      if (low.includes('safety') || low.includes('housing') || low.includes('personal')) continue;
      if (low.includes('warm') || low.includes('referral')) categoriesForFellow.add('Warm network / referral gap');
      else if (low.includes('role') || low.includes('target') || low.includes('clarity')) categoriesForFellow.add('Role clarity / targeting');
      else if (low.includes('interview') || low.includes('practice')) categoriesForFellow.add('Interview & story prep');
      else if (low.includes('missing')) categoriesForFellow.add('Missing intake details');
      else categoriesForFellow.add('Other / general follow-up');
    }
    for (const category of categoriesForFellow) blockerCatRaw[category] += 1;
  }
  // Complementary suppression: hide the entire dimension if any positive cell
  // is below k, so a single hidden cell cannot be recovered by subtraction.
  const protectDimension = (raw) => {
    const hasSmallPositiveCell = Object.values(raw).some((n) => n > 0 && n < minSize);
    if (!hasSmallPositiveCell) return suppressSmallCells(raw, minSize);
    const cells = Object.fromEntries(Object.keys(raw).map((key) => [key, {
      count: null, suppressed: true, display: 'Suppressed (dimension protected)',
    }]));
    return { cells, suppressedCount: Object.keys(cells).length, minGroupSize: minSize, dimensionSuppressed: true };
  };
  const byCampus = protectDimension(byCampusRaw), byCohort = protectDimension(byCohortRaw);
  const byCareerCommunity = protectDimension(byCommunityRaw), internshipPipeline = protectDimension(pipelineRaw);
  const followUpDistribution = protectDimension(followUpRaw), blockerCategories = protectDimension(blockerCatRaw);
  const safeMetric = (value) => value > 0 && value < minSize ? `Suppressed (< ${minSize})` : value;
  const safePartnerRequests = Array.isArray(partnerRequests) ? partnerRequests.length : 0;
  return {
    notice: 'Aggregate-only output. A breakdown dimension is fully suppressed if any positive cell is below the configured minimum. This prototype safeguard is not a guarantee against all inference or a production privacy control.',
    totalFellows: list.length, smallCellMinSize: minSize,
    approvedInterventions: safeMetric(approvedInterventions),
    completedFollowUps: safeMetric(completedFollowUps),
    warmIntroOutcomes: safeMetric(warmIntroOutcomes),
    partnerWarmIntroRequestsCount: safeMetric(safePartnerRequests),
    byCampus: byCampus.cells, byCohort: byCohort.cells, byCareerCommunity: byCareerCommunity.cells,
    internshipPipeline: internshipPipeline.cells, followUpDistribution: followUpDistribution.cells,
    blockerCategories: blockerCategories.cells,
    dimensionSuppression: {
      campus: Boolean(byCampus.dimensionSuppressed), cohort: Boolean(byCohort.dimensionSuppressed),
      careerCommunity: Boolean(byCareerCommunity.dimensionSuppressed),
      internshipPipeline: Boolean(internshipPipeline.dimensionSuppressed),
      followUpDistribution: Boolean(followUpDistribution.dimensionSuppressed),
      blockerCategories: Boolean(blockerCategories.dimensionSuppressed),
    },
    totalSuppressedCells: byCampus.suppressedCount + byCohort.suppressedCount +
      byCareerCommunity.suppressedCount + internshipPipeline.suppressedCount +
      followUpDistribution.suppressedCount + blockerCategories.suppressedCount,
  };
}

/**
 * RFC-4180 compliant CSV line parser (handles quoted commas and escaped quotes).
 */
export function parseCsvRows(csvText) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  const s = String(csvText || '');

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const next = s[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(cell);
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

/**
 * Import and validate CSV rows against documented schema.
 */
export function importCsv(csvText, existingFellows = []) {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) {
    return {
      ok: false,
      imported: [],
      duplicates: [],
      errors: ['CSV must include a header row and at least one data row.'],
    };
  }

  const headers = rows[0].map((h) => h.trim().toLowerCase());
  const requiredHeaders = ['fellow_id', 'preferred_name'];
  const missingHeaders = requiredHeaders.filter((h) => !headers.includes(h));
  if (missingHeaders.length > 0) {
    return {
      ok: false,
      imported: [],
      duplicates: [],
      errors: [`Missing required CSV column(s): ${missingHeaders.join(', ')}`],
    };
  }

  const imported = [];
  const duplicates = [];
  const errors = [];
  const seenInBatch = [...existingFellows];

  for (let rIdx = 1; rIdx < rows.length; rIdx++) {
    const cols = rows[rIdx];
    const rawObj = {};
    headers.forEach((h, i) => {
      rawObj[h] = cols[i] !== undefined ? cols[i].trim() : '';
    });

    const parsedSafety = parseIntake(rawObj.source_note || '').extracted.possible_safety_concern;
    const candidate = {
      fellow_id: rawObj.fellow_id,
      preferred_name: rawObj.preferred_name,
      campus: rawObj.campus || 'Chicago Demo Campus',
      cohort: rawObj.cohort || '',
      graduation_year: rawObj.graduation_year === '' ? null : rawObj.graduation_year,
      major: rawObj.major || null,
      career_community: rawObj.career_community || 'Unknown',
      internship_status: rawObj.internship_status || 'unknown',
      warm_intros_count: rawObj.warm_intros_count === '' ? null : rawObj.warm_intros_count,
      cold_applications_count: rawObj.cold_applications_count === '' ? null : rawObj.cold_applications_count,
      last_touchpoint_date: rawObj.last_touchpoint_date || null,
      blockers: rawObj.blockers || '',
      source_note: rawObj.source_note || '',
      follow_up_status: rawObj.follow_up_status || 'not_started',
      possible_safety_concern: parsedSafety,
      is_synthetic: rawObj.is_synthetic === 'true' && String(rawObj.fellow_id || '').startsWith('DEMO-'),
    };
    if (!candidate.is_synthetic) {
      errors.push(`Row ${rIdx + 1} (${rawObj.fellow_id || 'unnamed'}): demo imports require is_synthetic=true and a DEMO- ID. Real student records are not accepted.`);
      continue;
    }

    const validation = validateProfile(candidate);
    if (!validation.valid) {
      errors.push(`Row ${rIdx + 1} (${rawObj.fellow_id || 'unnamed'}): ${validation.errors.join(' ')}`);
      continue;
    }

    const dup = findDuplicates(validation.normalized, seenInBatch);
    if (dup.hasDuplicate) {
      duplicates.push({ row: rIdx + 1, record: validation.normalized, matchType: dup.matchType, matchedId: dup.matchedFellow.fellow_id });
      continue;
    }

    imported.push(validation.normalized);
    seenInBatch.push(validation.normalized);
  }

  return {
    ok: imported.length > 0 || (errors.length === 0 && duplicates.length > 0),
    imported,
    duplicates,
    errors,
  };
}

function escapeCsvCell(value) {
  const s = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

/**
 * Export staff CSV for review/import with configurable column mapping.
 */
export function exportStaffCsv(fellows, rules = DEFAULT_RULES, mapping = DEFAULT_CSV_MAPPING) {
  const cols = mapping && mapping.length > 0 ? mapping : DEFAULT_CSV_MAPPING;
  const headerLine = cols.map((c) => escapeCsvCell(c.header)).join(',');
  const lines = [headerLine];

  for (const f of fellows || []) {
    const evalRes = evaluateNeeds(f, rules);
    const enriched = {
      ...f,
      blockers: (f.blockers || []).join('; '),
      priority_tier: evalRes.tier,
    };
    const row = cols.map((c) => escapeCsvCell(enriched[c.internal]));
    lines.push(row.join(','));
  }
  return lines.join('\n');
}

/**
 * Export anonymized aggregate CSV (allowlist only, small-cell suppressed).
 */
export function exportAggregateCsv(sanitized) {
  const lines = ['category_group,label,count_display,suppressed'];
  const sections = [
    ['campus', sanitized.byCampus],
    ['cohort', sanitized.byCohort],
    ['career_community', sanitized.byCareerCommunity],
    ['internship_pipeline', sanitized.internshipPipeline],
    ['follow_up_status', sanitized.followUpDistribution],
    ['blocker_category', sanitized.blockerCategories],
  ];
  for (const [group, map] of sections) {
    for (const [label, cell] of Object.entries(map || {})) {
      lines.push([
        escapeCsvCell(group),
        escapeCsvCell(label),
        escapeCsvCell(cell.display),
        escapeCsvCell(cell.suppressed ? 'true' : 'false'),
      ].join(','));
    }
  }
  return lines.join('\n');
}

export function createActivityEvent(actor, action, targetId, detail) {
  return {
    id: `ACT-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    actor: actor || 'Demo Staff Coordinator',
    action,
    target_id: targetId || 'SYSTEM',
    detail: String(detail || ''),
  };
}
