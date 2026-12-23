import React from 'react';
import { AlarmClock, Flame, Megaphone, PhoneCall, ShieldAlert, Timer } from 'lucide-react';
import StealthLandingPage, { type StealthPageConfig } from './StealthLandingPage';
import ogImage from '@/assets/og/crisis-reputation-management.png';

const cfg: StealthPageConfig = {
  path: '/crisis-reputation-management',
  title: 'Crisis PR & Reputation Management | A.R.I.A™',
  metaDescription:
    'Operator-led crisis PR & reputation management. Live response across press, Google, AI search, social & legal for founders, executives & brands.',
  image: ogImage,
  imageWidth: 1200,
  imageHeight: 630,
  imageType: 'image/png',
  h1: 'Crisis PR & Reputation Management',

  heroEyebrow: 'When the next 72 hours decide everything',
  heroSubhead:
    'A crisis PR and crisis management PR team that responds live, across press, Google, ChatGPT, Gemini, social, legal and stakeholder channels. Not a dashboard. A crisis communications agency that picks up.',
  problem: {
    heading: 'Modern crisis PR happens in four places at once.',
    body: [
      'A bad story now lands on Google, gets summarised inside ChatGPT and Gemini, spreads on social, and gets called by a journalist, all within hours. The classic crisis PR playbook addresses the press release. It does not address the AI summary that has already shaped half the readers’ first impression.',
      'A.R.I.A is a crisis communications agency whose crisis management PR practice runs all four lanes in parallel: search-surface containment, AI-search correction, social and platform escalation, and direct stakeholder communication, with legal coordination where required.',
      'Engagements are operator-led. There is a named lead on call, a defined first-72-hours playbook, and quantified reporting back to your board, sponsor, investor or governing body for as long as the incident is live.',
    ],
  },
  capabilities: [
    { icon: AlarmClock, title: 'Named operator lead', body: 'One point of contact and one named operator lead for the life of the incident. Availability is agreed with you at onboarding.' },
    { icon: Timer, title: 'First-72-hours playbook', body: 'A pre-built sequence covering hour 0 through hour 72, not improvised under pressure.' },
    { icon: Flame, title: 'Search-surface containment', body: 'Negative URLs delisted, push-down launched, knowledge panel corrected and outdated content tools exhausted within the first cycle.' },
    { icon: ShieldAlert, title: 'AI-search correction', body: 'ChatGPT, Gemini, Perplexity and AI Overviews actively corrected so they stop confidently summarising the wrong version.' },
    { icon: Megaphone, title: 'Platform & social escalation', body: 'Direct platform escalation routes for trust & safety, defamation, harassment, doxxing, and coordinated inauthentic behaviour.' },
    { icon: PhoneCall, title: 'Stakeholder comms', body: 'Direct briefing of sponsors, investors, board, federation or partners so they hear it from you first, framed correctly.' },
  ],
  keywordClusters: [
    {
      title: 'Crisis PR',
      items: [
        'Crisis PR',
        'Crisis management PR',
        'PR crisis management',
        'Crisis PR firms',
        'Crisis management agency',
        'Crisis communications agency',
        'Reputation crisis consultant',
        'Crisis PR response',
      ],
    },
    {
      title: 'Threat types',
      items: [
        'Defamation crisis',
        'Smear campaign response',
        'Doxxing response',
        'Online harassment response',
        'Cancel-campaign response',
        'Activist campaign defence',
        'Hostile journalism response',
        'Coordinated review-bomb response',
      ],
    },
    {
      title: 'Channels worked',
      items: [
        'Google delisting',
        'AI search correction',
        'Knowledge panel correction',
        'Social platform escalation',
        'Defamation pre-action',
        'Stakeholder briefing',
        'Sponsor & investor comms',
      ],
    },
  ],
  methodology: [
    { step: '00', title: 'Activation call', body: 'Single phone call activates a named operator lead, briefs your team, and starts the clock on the first-72-hours playbook.' },
    { step: '01', title: 'Hour 0–6: containment', body: 'Surface scan, severity grading, immediate platform escalations, legal triggers prepared, knowledge panel correction filed.' },
    { step: '02', title: 'Hour 6–24: correction', body: 'AI-search correction, push-down launched, RTBF/defamation pre-action issued, stakeholder briefing pack drafted.' },
    { step: '03', title: 'Hour 24–48: counter-narrative', body: 'Authoritative content published on owned and earned surfaces, sponsor/investor/board briefings delivered, social platform escalations followed up.' },
    { step: '04', title: 'Hour 48–72: stabilisation', body: 'Resurfacing monitor active across Google and AI surfaces, severity trend reported, longer-arc plan agreed with your team.' },
    { step: '05', title: 'Beyond 72h: durable defence', body: 'Engagement transitions into ongoing monitoring and defence so the same story can’t come back through a different door.' },
  ],
  comparison: {
    competitorLabel: 'Traditional crisis PR agencies',
    rows: [
      { feature: 'Press strategy & spokesperson briefing', competitor: true, aria: true },
      { feature: 'Search-surface containment (Google)', competitor: 'Limited', aria: 'Full' },
      { feature: 'AI-search correction (ChatGPT/Gemini/AI Overviews)', competitor: false, aria: true },
      { feature: 'Platform escalation (trust & safety)', competitor: 'Sometimes', aria: 'Always' },
      { feature: 'Defamation pre-action & RTBF', competitor: 'Via referral', aria: 'Integrated' },
      { feature: 'Stakeholder briefing pack', competitor: true, aria: true },
      { feature: 'Quantified reputation telemetry', competitor: false, aria: true },
      { feature: 'Post-crisis durable defence', competitor: 'Optional', aria: 'Built-in' },
    ],
  },
  faqs: [
    { q: 'What is crisis PR?', a: 'Crisis PR is the rapid, coordinated management of communications when an event threatens an individual’s or organisation’s reputation. It combines press strategy, spokesperson briefing and stakeholder messaging to control the narrative. A.R.I.A extends classic crisis PR beyond the press release to the surfaces that actually shape opinion today, Google results, AI-search summaries (ChatGPT, Gemini, AI Overviews), social platforms and legal channels, run in parallel by a named operator lead.' },
    { q: 'How do you handle a PR crisis?', a: 'Handle a PR crisis in four moves: (1) contain, grade severity, escalate to platforms and prepare legal triggers within the first hours; (2) correct, fix Google and AI-search surfaces so they stop repeating the wrong version; (3) counter, publish authoritative content and brief sponsors, investors and board directly so they hear it from you first; (4) stabilise, monitor for resurfacing and transition into durable defence. A.R.I.A runs this as a pre-built first-72-hours playbook rather than improvising under pressure.' },
    { q: 'How fast can you activate?', a: 'Urgent matters are prioritised and a named operator lead is assigned at the start. Activation timing depends on the situation and is agreed with you at onboarding. We do not promise a fixed response time.' },
    { q: 'Do you replace my PR agency?', a: 'No. A.R.I.A runs the reputation-surface, AI-search, platform and legal lanes alongside whatever PR or comms team you already have.' },
    { q: 'What if the story is already in ChatGPT?', a: 'AI-search correction is a core part of the playbook. We address the underlying source contamination so the models stop repeating the story as fact.' },
    { q: 'Can you coordinate with my lawyers?', a: 'Yes, and we can also coordinate specialist UK defamation and privacy solicitors if you do not already have them.' },
    { q: 'How is success measured?', a: 'Quantified telemetry: SERP composition, AI-output diffs vs baseline, citation counts, sentiment trajectory and resurfacing rates, reported daily during a live incident.' },
    { q: 'Do you work with families and protected individuals?', a: 'Yes. Family and protected-individual crises are handled with discretion and an explicit privacy-first protocol.' },
  ],
  relatedLinks: [
    { to: '/crisis-communications', label: 'Crisis Communications' },
    { to: '/executive-reputation-protection', label: 'Executive Reputation Protection' },
    { to: '/founder-reputation-protection', label: 'Founder Reputation Protection' },
    { to: '/negative-search-result-suppression', label: 'Negative Search Result Suppression' },
    { to: '/corporate-reputation-management', label: 'Corporate Reputation Management' },
    { to: '/resources/crisis-reputation-response-checklist', label: 'Crisis Reputation Response Checklist' },
  ],
  serviceType: 'Crisis reputation management',
  breadcrumbName: 'Crisis Reputation Management',
  leadCapture: {
    eyebrow: 'Get crisis PR help now',
    heading: 'Speak to a crisis PR operator',
    subtext:
      'Tell us what’s happening. A named crisis PR operator reviews every request and responds fast with a first-move plan across press, Google, AI search, social and legal.',
    urgencyNote: 'Live incident? Flag it as breaking below and we prioritise your request.',
    submitLabel: 'Request crisis PR help',
    sourceTag: 'Crisis PR lead: /crisis-reputation-management',
  },
  guide: {
    eyebrow: 'Playbook',
    heading: 'How to handle a PR crisis: a step-by-step guide',
    intro:
      'Effective crisis management PR is a sequence, not a scramble. This is the crisis communication playbook A.R.I.A runs in the first hours of an incident, the same steps you can follow to stabilise a breaking story across press, Google, AI search and social.',
    steps: [
      { title: 'Step 1: Assess and grade the crisis', body: 'Before any statement, map what is being said, where, and how fast it is spreading. Grade severity and reach across press, Google, social and AI-search summaries so your crisis communication response is proportionate. In crisis management PR, an accurate first read prevents both over-reaction and dangerous silence.' },
      { title: 'Step 2: Activate the team and a single owner', body: 'Name one crisis lead and one decision-maker. Confusion over who speaks is the most common crisis communication failure. Brief legal, leadership and any PR partners so approvals move in minutes, not hours.' },
      { title: 'Step 3: Agree the core message and holding statement', body: 'Draft a short, honest holding statement and the two or three key messages every channel will echo. Consistent messaging is the backbone of crisis communication, it stops the story mutating as it travels between journalists, staff and social feeds.' },
      { title: 'Step 4: Brief your spokesperson', body: 'Prepare the spokesperson with approved lines, likely questions and clear boundaries on what not to say. Well-run crisis management PR never sends anyone to the media un-briefed.' },
      { title: 'Step 5: Communicate across every channel at once', body: 'Release your message simultaneously to press, staff, customers and stakeholders, and correct the Google results and AI-search summaries (ChatGPT, Gemini, AI Overviews) that are already shaping opinion. Modern crisis communication has to cover the surfaces that summarise you, not just the press release.' },
      { title: 'Step 6: Brief stakeholders directly', body: 'Reach sponsors, investors, board, partners and employees before they read it elsewhere. Direct stakeholder communication keeps allies on-side and frames the story on your terms.' },
      { title: 'Step 7: Monitor, correct and adapt', body: 'Track coverage, sentiment, SERP composition and AI-output in real time. Correct inaccuracies quickly and update your messaging as facts develop, crisis communication is a live loop, not a one-off send.' },
      { title: 'Step 8: Stabilise, review and harden', body: 'Once the peak passes, monitor for resurfacing, publish authoritative content, and run a debrief. The strongest crisis management PR turns the incident into a hardened plan so the same story cannot return through a different door.' },
    ],
  },


};

export default function CrisisReputationManagementPage() {
  return <StealthLandingPage cfg={cfg} />;
}
