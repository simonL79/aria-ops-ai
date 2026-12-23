import React from 'react';
import { Scale, Gavel, FileCheck } from 'lucide-react';
import StealthLandingPage, { type StealthPageConfig } from './StealthLandingPage';

const cfg: StealthPageConfig = {
  path: '/legal-defence-compliance',
  title: 'Legal Defence & Compliance: A.R.I.A™',
  metaDescription:
    'General information and evidence preparation for reputation matters: UK GDPR erasure requests, right to be forgotten, defamation and cease and desist. Not a law firm. Solicitor referral where needed.',
  breadcrumbName: 'Legal Defence & Compliance',
  serviceType: 'Legal information, evidence preparation and solicitor referral for reputation matters',
  heroEyebrow: 'Legal Defence & Compliance',
  h1: (
    <>
      <span className="text-primary">Legal defence & compliance</span>: general information, evidence preparation and solicitor referral.
    </>
  ),
  heroSubhead:
    'Plain-English information on UK GDPR erasure requests, the right to be forgotten, defamation and cease and desist letters, with organised evidence and a referral to a qualified solicitor when a matter needs one. A.R.I.A is not a law firm and does not give legal advice.',
  problem: {
    heading: 'SEO push-down alone does not satisfy a defamation case, a regulator or a board.',
    body: [
      'Most reputation work stops at content suppression. That leaves the underlying liability, defamatory claims, unlawful personal data, breached NDAs, regulator-relevant disclosures, fully intact and still indexable.',
      'Law firms can pursue the legal route, but rarely instrument the technical surface: which URLs, which cached snapshots, which AI citations, which data brokers, which mirrors. ORM agencies do the opposite, content work without statutory weight.',
      'A.R.I.A helps bridge the two. We map the content, organise the evidence and explain the lawful routes in general terms, so that you or your solicitor can decide whether a UK GDPR Article 17 request, a platform report, a regulator complaint or a letter before action is appropriate. We do not guarantee removal.',
    ],
  },
  capabilities: [
    {
      icon: Scale,
      title: 'GDPR & RTBF requests',
      body: 'General information on UK GDPR Article 17 (right to erasure), search delisting and data-broker opt-outs, plus draft requests for you to review and send. Outcomes are decided by the controller, the platform or the ICO.',
    },
    {
      icon: Gavel,
      title: 'Defamation and cease and desist preparation',
      body: 'Organised evidence packs and background drafts for a qualified solicitor to review. Any letter before action or cease and desist letter is a matter for your solicitor.',
    },
    {
      icon: FileCheck,
      title: 'Clear record keeping',
      body: 'Dated records of what was found, what was requested and what happened, ready to share with your board or your solicitor.',
    },
  ],
  keywordClusters: [
    {
      title: 'Legal Reputation Defence',
      items: [
        'Legal reputation defence',
        'Defamation protection UK',
        'Defamation pre-action protocol',
        'Cease and desist online reputation',
        'Cease and desist drafting',
        'Online defamation removal',
        'Libel and slander response',
        'Reputation litigation support',
      ],
    },
    {
      title: 'GDPR & Right to Be Forgotten',
      items: [
        'GDPR erasure request',
        'Right to be forgotten UK',
        'UK GDPR Article 17',
        'Google delisting request',
        'Outdated content removal',
        'Data broker removal',
        'ICO escalation',
        'Personal data erasure',
      ],
    },
    {
      title: 'Compliance & Audit',
      items: [
        'Compliance reputation management',
        'Reputation record keeping',
        'Dated evidence records',
        'Regulatory disclosure response',
        'Board-grade reputation reporting',
        'Chain-of-custody evidence',
        'Reputation compliance logging',
        'Evidence pack for solicitor review',
      ],
    },
  ],
  methodology: [
    { step: '01', title: 'Legal surface mapping', body: 'Each URL, cached snapshot, AI citation and mirror is catalogued with its publisher or controller and the lawful routes that may be available.' },
    { step: '02', title: 'Pathway selection', body: 'For each item we set out the possible routes in general terms: an erasure request, a platform report, a regulator complaint or a referral to a solicitor. You decide which to pursue.' },
    { step: '03', title: 'Evidence packaging', body: 'Screenshots, archive captures, timestamps, hash digests and provenance assembled into an evidence pack per item, ready for solicitor review.' },
    { step: '04', title: 'Requests and referral', body: 'Draft requests are prepared for you to review and send. Where a matter needs legal advice or a letter before action, we refer you to a qualified solicitor. Status is tracked per item.' },
    { step: '05', title: 'Record and close', body: 'The outcome is recorded with dates and sources. A summary report is available on request.' },
  ],
  comparison: {
    competitorLabel: 'Content-only reputation work',
    rows: [
      { feature: 'Referral to a qualified solicitor where needed', competitor: 'Partial', aria: true },
      { feature: 'Technical surface mapping (URLs, mirrors, AI citations)', competitor: false, aria: true },
      { feature: 'Draft GDPR erasure requests for your review', competitor: 'Partial', aria: true },
      { feature: 'Evidence pack for solicitor review', competitor: false, aria: true },
      { feature: 'Data-broker opt-out requests', competitor: 'Partial', aria: true },
      { feature: 'AI-search source correction', competitor: false, aria: true },
      { feature: 'Dated record of each request and outcome', competitor: 'Partial', aria: true },
      { feature: 'Coordinated with SEO suppression in parallel', competitor: false, aria: true },
    ],
  },
  faqs: [
    {
      q: 'Are you a law firm?',
      a: 'No. A.R.I.A is not a law firm and does not give legal advice. Legal content on this site is general information only. We organise evidence and prepare draft requests for you to review, and where a matter needs legal advice we refer you to a qualified solicitor with the evidence pack already built.',
    },
    {
      q: 'What is UK GDPR Article 17 and when does it apply?',
      a: 'Article 17 of the UK GDPR gives data subjects the right to have personal data erased where it is no longer necessary, was unlawfully processed, or where consent is withdrawn. This is general information, not legal advice. We can help you prepare a request to the controller. If it is refused, you can complain to the ICO or speak to a solicitor.',
    },
    {
      q: 'How do you handle defamation cases?',
      a: 'We do not conduct defamation claims. We assemble an evidence pack with archived captures, timestamps and provenance, and refer you to a qualified solicitor, who advises on whether a letter before action or any other step is appropriate.',
    },
    {
      q: 'Is your audit trail admissible?',
      a: 'We keep dated records with sources and captures so that the evidence pack is clear and easy to review. Whether it is admissible in any proceeding is for your solicitor to advise on. We hold no security certification for this record keeping.',
    },
    {
      q: 'How quickly can a removal request be made?',
      a: 'Timing depends on the matter and the evidence available. Urgent items are prioritised, and any draft is reviewed by a person before it reaches you. We cannot guarantee how quickly a platform, publisher or regulator will respond.',
    },
    {
      q: 'Does this work alongside the SEO suppression service?',
      a: 'Yes, they are designed to run in parallel. Lawful removal requests address content at the source where a platform or publisher agrees, and search work improves the visibility of accurate material. Neither outcome is guaranteed.',
    },
  ],
  relatedLinks: [
    { to: '/suppress-negative-google-results', label: 'Suppress Negative Google Results' },
    { to: '/negative-search-result-suppression', label: 'Negative Search Result Suppression' },
    { to: '/crisis-reputation-management', label: 'Crisis Reputation Management' },
    { to: '/executive-reputation-protection', label: 'Executive Reputation Protection' },
    { to: '/online-reputation-management-uk', label: 'Online Reputation Management (UK)' },
  ],
};

const LegalDefenceCompliancePage: React.FC = () => <StealthLandingPage cfg={cfg} />;
export default LegalDefenceCompliancePage;
