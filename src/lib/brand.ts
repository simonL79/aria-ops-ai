/**
 * Single source of truth for the A.R.I.A name and founder identity.
 * Keep index.html's static JSON-LD in step with FOUNDER_SAME_AS.
 */
export const BRAND_NAME = 'A.R.I.A™';
export const BRAND_EXPANSION = 'Artificial Reputation Intelligence Agent';
export const SITE_URL = 'https://www.ariaops.co.uk';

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

/** The only public A.R.I.A prices. Everything else is quoted on application. */
export const PRICE_LADDER = [
  { id: 'basic', name: 'Monitor', monthlyGbp: 29, description: 'Understand how you appear in search and AI descriptions.', features: ['Monthly search and AI description check', 'Evidence log', 'Alert summary', 'Self-serve next steps'] },
  { id: 'individual', name: 'Protect', monthlyGbp: 97, description: 'Turn priority alerts into a clear correction plan.', features: ['Weekly monitoring', 'Priority alerts', 'Correction plan', 'Owner, due date and next step', 'Monthly report'] },
  { id: 'pro', name: 'Defend', monthlyGbp: 397, description: 'Case-led support for complex reputation concerns.', features: ['Daily monitoring', 'Named case owner', 'Crisis response planning', 'Lawful correction/removal requests', 'Weekly report', 'Private consultation'] },
] as const;

export const PLAN_COMPARISON = [
  { label: 'Monitoring', values: ['Monthly search and AI description check', 'Weekly monitoring', 'Daily monitoring'] },
  { label: 'Alerts', values: ['Alert summary', 'Priority alerts', 'Case-owner review'] },
  { label: 'Action support', values: ['Evidence log and self-serve next steps', 'Correction plan with owner, due date and next step', 'Crisis response planning and lawful correction/removal requests'] },
  { label: 'Reporting', values: ['Alert summary and evidence log', 'Monthly report', 'Weekly report'] },
  { label: 'Personal support', values: ['Self-serve', 'Plan with assigned owner for each next step', 'Named case owner and private consultation'] },
] as const;

export const PLAN_LIMITATIONS = 'Monitoring uses public sources. Monitoring frequency is not a response-time promise or round-the-clock support. Lawful methods only, with no guarantee of correction or removal. General information only, not legal advice; consult a qualified solicitor for legal advice.';
export const BILLING_TERMS = 'Billed monthly with automatic renewal. Current terms state a 90-day initial engagement, followed by cancellation on reasonable notice unless otherwise agreed in writing. VAT treatment and the exact cancellation notice period are awaiting confirmation. Please confirm these before subscribing.';

export const PRICE_ON_APPLICATION = 'Quoted on application';
