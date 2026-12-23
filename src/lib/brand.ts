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
  { id: 'basic', name: 'Personal Shield', monthlyGbp: 29 },
  { id: 'individual', name: 'Creator Shield', monthlyGbp: 97 },
  { id: 'pro', name: 'Business Shield', monthlyGbp: 397 },
] as const;
export const PRICE_ON_APPLICATION = 'Quoted on application';
