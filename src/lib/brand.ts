/**
 * Single source of truth for the A.R.I.A name and founder identity.
 * Keep index.html's static JSON-LD in step with FOUNDER_SAME_AS.
 */
export const BRAND_NAME = 'A.R.I.A™';
export const BRAND_EXPANSION = 'Artificial Reputation Intelligence Agent';
export const SITE_URL = 'https://www.ariaops.co.uk';

/** The only enquiry address for ariaops.co.uk. Confirmed by Simon Lindsay. */
export const ENQUIRY_EMAIL = 'simon@ariaops.co.uk';
export const ENQUIRY_MAILTO = `mailto:${ENQUIRY_EMAIL}`;
export const ENQUIRY_CONTACT_POINT = {
  '@type': 'ContactPoint',
  contactType: 'customer enquiries',
  email: ENQUIRY_EMAIL,
  areaServed: 'GB',
  availableLanguage: 'en-GB',
} as const;

export const FOUNDER = {
  name: 'Simon Lindsay',
  profilePath: '/simon-lindsay',
  website: 'https://simon-lindsay.com',
  nnsm: 'https://nnsm.co.uk',
} as const;

/** Verified founder profiles only. Add a profile here once Simon has confirmed it. */
export const FOUNDER_SAME_AS = [FOUNDER.website, FOUNDER.nnsm] as const;

export const FOUNDER_PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#simon-lindsay`,
  name: FOUNDER.name,
  url: `${SITE_URL}${FOUNDER.profilePath}`,
  jobTitle: 'Founder',
  email: ENQUIRY_EMAIL,
  contactPoint: ENQUIRY_CONTACT_POINT,
  worksFor: { '@type': 'Organization', name: BRAND_NAME, url: `${SITE_URL}/` },
  sameAs: [...FOUNDER_SAME_AS],
};

/** Standing commitments shown wherever outcomes or legal topics are discussed. */
export const LAWFUL_COMMITMENTS = [
  { title: 'No guaranteed removal', body: 'We cannot guarantee that any content will be removed or suppressed. Outcomes depend on the platform, the content and the law.' },
  { title: 'Lawful methods only', body: 'We work through public sources, platform policies and recognised legal routes.' },
  { title: 'No hacking or impersonation', body: 'We do not hack accounts, access private messages or impersonate anyone.' },
  { title: 'General information, not legal advice', body: 'Legal content on this site is general information only. For advice on your situation, please speak to a qualified solicitor.' },
] as const;

/**
 * Legal Shield allowances per plan. Change the numbers here only: every page,
 * the FAQ and the tests read them from this file.
 */
export const LEGAL_SHIELD_PROTECT_PACKS_PER_MONTH = 1;
export const LEGAL_SHIELD_DEFEND_OPEN_MATTERS = 2;

/** What ARIA Legal Shield is. Nothing outside this list is offered. */
export const LEGAL_SHIELD_SCOPE = [
  { title: 'General legal information', body: 'Plain-English information about the routes that may be open to you. It is not advice on your situation.' },
  { title: 'Evidence organisation', body: 'Your screenshots, messages and documents gathered, labelled and dated in one place.' },
  { title: 'Chronology', body: 'A dated timeline of events that a solicitor can read quickly.' },
  { title: 'Document checklists', body: 'A list of what to collect and keep for the type of matter you describe.' },
  { title: 'Draft letters for solicitor review', body: 'Draft wording prepared from your facts, for a qualified solicitor to review before anything is sent.' },
  { title: 'Solicitor referral and hand-off', body: 'Where legal advice or formal action is needed, we refer you to a qualified solicitor and hand over an organised file.' },
] as const;

export const LEGAL_SHIELD_STATEMENT = 'ARIA Legal Shield™ is not a law firm and does not give legal advice. It provides general legal information and helps you organise evidence and draft documents for a solicitor to review. Regulated legal work is carried out only by a qualified solicitor under a separate engagement between you and that solicitor. No removal or other outcome is guaranteed.';

export const LEGAL_SHIELD_LIMITS = [
  'Monitor does not include a Legal Shield case pack.',
  `Protect includes up to ${LEGAL_SHIELD_PROTECT_PACKS_PER_MONTH} Legal Shield evidence pack per month, covering one matter: organised evidence, a chronology and a document checklist. Unused packs do not carry over.`,
  `Defend includes Legal Shield case preparation for up to ${LEGAL_SHIELD_DEFEND_OPEN_MATTERS} open matters at a time, including draft letters for solicitor review and a solicitor hand-off file.`,
  'Priority hand-off on Defend means your file is prepared ahead of other requests. It is not a promise about timing.',
  'Draft letters are prepared for solicitor review only. A.R.I.A™ does not send letters or file requests on your behalf.',
] as const;

export const LEGAL_SHIELD_FAIR_USE = 'Fair use applies. Each pack or matter covers one dispute concerning one person or organisation, based on the material you provide and public sources. Very large evidence sets, urgent work or several related disputes may need a separate engagement, quoted on application.';

export const LEGAL_SHIELD_EXCLUSIONS = [
  'Legal advice on your situation, or an opinion on your prospects',
  'Representation, negotiation, court or tribunal work, or any other reserved legal activity',
  'Sending letters, filing claims or making complaints on your behalf',
  'Solicitor, barrister, court or expert fees, which you agree and pay separately',
  'Any guarantee of removal, correction or outcome',
] as const;

/** The only public A.R.I.A prices. Everything else is quoted on application. */
export const PRICE_LADDER = [
  { id: 'basic', name: 'Monitor', monthlyGbp: 29, description: 'Understand how you appear in search and AI descriptions.', features: ['Monthly search and AI description check', 'Evidence log', 'Alert summary', 'Self-serve next steps'], legalShield: 'No Legal Shield case pack' },
  { id: 'individual', name: 'Protect', monthlyGbp: 97, description: 'Turn priority alerts into a clear correction plan.', features: ['Weekly monitoring', 'Priority alerts', 'Correction plan', 'Owner, due date and next step', 'Monthly report'], legalShield: `Legal Shield evidence preparation, up to ${LEGAL_SHIELD_PROTECT_PACKS_PER_MONTH} evidence pack per month` },
  { id: 'pro', name: 'Defend', monthlyGbp: 397, description: 'Case-led support for complex reputation concerns.', features: ['Daily monitoring', 'Named case owner', 'Crisis response planning', 'Lawful correction/removal requests', 'Weekly report', 'Private consultation'], legalShield: `Legal Shield case preparation and priority solicitor hand-off, up to ${LEGAL_SHIELD_DEFEND_OPEN_MATTERS} open matters at a time` },
] as const;

export const PLAN_COMPARISON = [
  { label: 'Monitoring', values: ['Monthly search and AI description check', 'Weekly monitoring', 'Daily monitoring'] },
  { label: 'Alerts', values: ['Alert summary', 'Priority alerts', 'Case-owner review'] },
  { label: 'Action support', values: ['Evidence log and self-serve next steps', 'Correction plan with owner, due date and next step', 'Crisis response planning and lawful correction/removal requests'] },
  { label: 'Reporting', values: ['Alert summary and evidence log', 'Monthly report', 'Weekly report'] },
  { label: 'Legal Shield', values: ['No Legal Shield case pack', `Evidence preparation: up to ${LEGAL_SHIELD_PROTECT_PACKS_PER_MONTH} evidence pack per month`, `Case preparation and priority solicitor hand-off: up to ${LEGAL_SHIELD_DEFEND_OPEN_MATTERS} open matters at a time`] },
  { label: 'Personal support', values: ['Self-serve', 'Plan with assigned owner for each next step', 'Named case owner and private consultation'] },
] as const;

export const PLAN_LIMITATIONS = 'Monitoring uses public sources. Monitoring frequency is not a response-time promise or round-the-clock support. Lawful methods only, with no guarantee of correction or removal. General information only, not legal advice; consult a qualified solicitor for legal advice.';
export const BILLING_TERMS = 'All plan prices are VAT-inclusive. Billed monthly with automatic renewal. The initial engagement period is 90 days. After the initial 90 days, you may cancel with 30 days’ notice.';

export const PRICE_ON_APPLICATION = 'Quoted on application';
