import { BILLING_TERMS, LEGAL_SHIELD_LIMITS, LEGAL_SHIELD_STATEMENT } from '@/lib/brand';

export const ATHLETE_LEGAL_SHIELD_PATH = '/services/legal-shield/athletes';

/** Illustrative situations, not client stories or promises of an outcome. */
export const athleteLegalShieldUseCases = [
  { title: 'Impersonation and fake accounts', body: 'For athletes, fighters and creators: organise account URLs, screenshots, dates and official profile references to support a lawful platform report or solicitor review.' },
  { title: 'Defamation and sponsor-damaging false claims', body: 'For athletes and executives: record the exact allegation, its source and any sponsor correspondence. Keep verified facts separate from disputed claims for a solicitor to assess.' },
  { title: 'Harassment and targeted abuse', body: 'For public-facing professionals: build an incident chronology from material you lawfully hold. Record recurring accounts and threats without engaging with or impersonating them.' },
  { title: 'Contract and document organisation', body: 'Index sponsorship, management, promoter and employment documents, versions and correspondence. Prepare a checklist and questions for a solicitor, not contract interpretation or negotiation.' },
  { title: 'Fight-week incident evidence', body: 'For fighters and their teams: organise weigh-in, press conference and event incidents by date, source and context, with witness details where appropriately provided. Fight-week work does not include guaranteed urgent cover.' },
  { title: 'Media and social evidence preservation', body: 'Keep source URLs, capture dates, original files and contextual screenshots from public sources or material you lawfully provide. Do not edit originals, access private accounts or claim automatic capture of every post.' },
  { title: 'Safeguarding referral preparation', body: 'Organise a factual summary for an appropriate club, governing-body safeguarding lead or statutory service. Legal Shield is not an emergency service or a safeguarding investigation.' },
  { title: 'Consent-based team hand-off', body: 'Prepare an agreed summary for an agent, manager or promoter. Agree the recipient, purpose and specific material with the person concerned before sharing; solicitor hand-off remains a separate legal engagement.' },
] as const;

export const athleteLegalShieldFaqs = [
  { q: 'Who is athlete reputation Legal Shield for?', a: 'Athletes, fighters, creators, executives and industry professionals organising reputation-related evidence. The use cases are illustrative, not accounts of clients or results.' },
  { q: 'What does each plan include?', a: `${LEGAL_SHIELD_LIMITS.join(' ')} The same allowances apply to sports and professional matters. There is no additional sports membership or separate Legal Shield fee.` },
  { q: 'Can Legal Shield advise on a sponsorship or fight contract?', a: 'No. It can organise documents, versions and correspondence and prepare a checklist of questions. Contract interpretation, negotiation and legal advice are for a qualified solicitor under a separate engagement. Solicitor fees are not included.' },
  { q: 'Can you help during fight week?', a: 'Legal Shield can support an incident chronology and evidence preparation within your plan limits. Daily monitoring on Defend is not round-the-clock support or a guaranteed response time. Urgent or extensive work may need separate scoping, quoted on application.' },
  { q: 'Will you share evidence with my agent, manager or promoter?', a: 'Only with your consent to the named recipient, purpose and material. Hand-off preparation does not automatically share files or authorise anyone to act for you. Safeguarding concerns may require a statutory reporting route; confidentiality is not promised where disclosure is legally required.' },
  { q: 'What should I do about an immediate safety or safeguarding concern?', a: 'Do not wait for reputation monitoring. If someone is in immediate danger in the UK, call 999. For safeguarding concerns, contact the appropriate club or governing-body safeguarding lead or statutory service. Do not redistribute sensitive material involving children. Legal Shield is not an emergency service and does not investigate safeguarding concerns.' },
  { q: 'Can you guarantee removal or a sponsor outcome?', a: `No. ${LEGAL_SHIELD_STATEMENT} We use lawful methods only and do not hack, impersonate anyone or access private messages.` },
  { q: 'How do pricing, renewal and cancellation work?', a: `The plans are Monitor £29, Protect £97 and Defend £397 per month. ${BILLING_TERMS} Sports and professional use cases do not change these terms.` },
] as const;