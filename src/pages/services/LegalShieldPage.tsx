import React from 'react';
import { Link } from 'react-router-dom';
import PublicLayout from '@/components/layout/PublicLayout';
import SEO from '@/components/seo/SEO';
import LegalShieldEscalationWorkflow from '@/components/services/LegalShieldEscalationWorkflow';
import SectionDivider from '@/components/ui/SectionDivider';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import CinematicImage, { CINEMATIC_VARIANTS } from '@/components/ui/CinematicImage';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import StickyPricingBar from '@/components/widgets/StickyPricingBar';
import { BILLING_TERMS, PRICE_LADDER, LEGAL_SHIELD_SCOPE, LEGAL_SHIELD_STATEMENT, LEGAL_SHIELD_LIMITS, LEGAL_SHIELD_FAIR_USE, LEGAL_SHIELD_EXCLUSIONS } from '@/lib/brand';
import LegalShieldPlanScope from '@/components/services/LegalShieldPlanScope';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Scale,
  FileText,
  ListChecks,
  Clock,
  AlertTriangle,
  Mail,
  ArrowRight,
  ShieldCheck,
  FileSearch,
  Users,
  Home,
  Briefcase,
  Trophy,
  Building2,
  HeartHandshake,
  Globe,
  Check,
  Smartphone,
  BrainCircuit,
} from 'lucide-react';

const supportAreas: { icon: React.ElementType; title: string; items: string[]; href: string; linkLabel: string }[] = [
  {
    icon: ShieldCheck,
    title: 'Personal Legal Protection',
    items: ['Consumer disputes', 'Debt and finance', 'Insurance issues', 'Parking appeals', 'Small claims preparation', 'Identity theft', 'Fraud reporting information', 'Neighbour disputes', 'Harassment evidence organisation'],
    href: '/legal-defence-compliance#capabilities',
    linkLabel: 'Explore legal defence',
  },
  {
    icon: Home,
    title: 'Home & Property',
    items: ['Boundary disputes', 'Home improvement disputes', 'Builder disagreements', 'Landlord and tenant matters', 'Housing issues', 'Property damage claims', 'Insurance documentation'],
    href: '/legal-defence-compliance#coverage',
    linkLabel: 'Explore property legal support',
  },
  {
    icon: Briefcase,
    title: 'Employment',
    items: ['Workplace grievances', 'Disciplinary preparation', 'Redundancy information', 'Employment rights information', 'Settlement agreement preparation', 'Evidence organisation'],
    href: '/legal-defence-compliance#problem',
    linkLabel: 'Explore employment support',
  },
  {
    icon: Trophy,
    title: 'Sports & Entertainment',
    items: ['Athlete contracts', 'Sponsorship agreements', 'Image rights', 'Commercial partnerships', 'Management agreements', 'Intellectual property awareness', 'Dispute preparation'],
    href: '/services/legal-shield/athletes',
    linkLabel: 'Explore athlete reputation Legal Shield',
  },
  {
    icon: Building2,
    title: 'Business Protection',
    items: ['Contract summaries for solicitor review', 'Supplier disputes', 'Client disputes', 'Late payment documentation', 'Terms and conditions checklists', 'HR documentation', 'Compliance checklists'],
    href: '/legal-defence-compliance#methodology',
    linkLabel: 'Explore business legal defence',
  },
  {
    icon: HeartHandshake,
    title: 'Family & Everyday Legal Matters',
    items: ['Consumer rights', 'Travel disputes', 'Warranty claims', 'School complaints', 'Local authority complaints', 'Financial disagreements'],
    href: '/legal-defence-compliance#faq',
    linkLabel: 'Explore everyday legal support',
  },
  {
    icon: Globe,
    title: 'Reputation & Digital Protection',
    items: ['Online abuse evidence packs', 'Defamation preparation', 'Privacy concerns', 'Copyright issues', 'Platform complaints', 'Digital evidence preservation'],
    href: '/reputation-threat-score#capabilities',
    linkLabel: 'Explore reputation threat scoring',
  },
];

const ecosystem: { icon: React.ElementType; name: string; body: string }[] = [
  { icon: ShieldCheck, name: 'ARIA Reputation™', body: 'Protects your name.' },
  { icon: Smartphone, name: 'ARIA Mobile™', body: 'Keeps you connected.' },
  { icon: Scale, name: 'ARIA Legal Shield™', body: 'Protects your legal position.' },
  { icon: BrainCircuit, name: 'ARIA Intelligence™', body: 'Helps you make informed decisions.' },
  { icon: Building2, name: 'ARIA Business™', body: 'Supports organisations with AI-powered operations.' },
];


const faqs: { q: string; a: string }[] = [
  {
    q: 'Is ARIA Legal Shield a law firm?',
    a: `No. ${LEGAL_SHIELD_STATEMENT}`,
  },
  {
    q: 'What does ARIA Legal Shield actually produce?',
    a: `${LEGAL_SHIELD_SCOPE.map((x) => x.title).join(', ')}. Nothing outside this list is offered.`,
  },
  {
    q: 'Can it conduct legal proceedings or go to court for me?',
    a: 'No. In England & Wales certain activities are "reserved legal activities", such as conducting litigation, rights of audience, probate, conveyancing, notarial work and administering oaths. ARIA does not perform these and does not act as a solicitor. It prepares you so a regulated firm can act faster and at lower cost.',
  },
  {
    q: 'Which plans include Legal Shield, and what are the limits?',
    a: `${LEGAL_SHIELD_LIMITS.join(' ')} ${LEGAL_SHIELD_FAIR_USE}`,
  },
  {
    q: 'What is not included?',
    a: `${LEGAL_SHIELD_EXCLUSIONS.join('. ')}.`,
  },
  {
    q: 'Can you guarantee that content will be removed?',
    a: 'No. Nobody can honestly guarantee removal. Any request is decided by the platform, publisher, regulator or court, and any formal step is taken by you or your solicitor.',
  },
  {
    q: 'Who is it for?',
    a: 'Consumers, tenants and employees dealing with complaints and disputes; small businesses facing unpaid invoices, bad reviews or supplier issues; and creators, public figures and athletes dealing with defamation, harassment or reputation attacks.',
  },
  {
    q: 'How does billing work?',
    a: `Legal Shield has no separate fee. It is part of the A.R.I.A plans: ${PRICE_LADDER.map((p) => `${p.name} at £${p.monthlyGbp} per month`).join(', ')}. ${BILLING_TERMS} These are the only published prices. The Crisis Pack and any private audit or campaign are quoted on application.`,
  },
  {
    q: 'What is the Crisis Pack?',
    a: 'The Crisis Pack is a separate one-off engagement for urgent situations, quoted on application. It includes an evidence pack, a chronology, a draft letter for solicitor review, a risk summary and a solicitor hand-off file.',
  },
  {
    q: 'How does this connect to the rest of A.R.I.A™?',
    a: 'Legal Shield plugs directly into reputation monitoring, crisis response and evidence protection. When a threat surfaces, you already have the structure to act, clarity first, evidence organised, and a clean handover file if escalation is needed.',
  },
];

const produces = [
  { icon: FileSearch, title: 'Legal issue summary', body: 'Your situation explained in plain English, what it means and where you stand.' },
  { icon: ListChecks, title: 'Evidence checklist', body: 'Exactly what to gather and keep, so nothing critical is lost.' },
  { icon: Clock, title: 'Timeline of events', body: 'A structured chronology that turns scattered messages into a clear record.' },
  { icon: FileText, title: 'Draft complaint / response letter', body: 'Draft wording for complaints, responses, disputes or allegations, prepared for a qualified solicitor to review before anything is sent.' },
  { icon: AlertTriangle, title: 'Risk flags', body: 'Where the real exposure is, and what to be careful about before you act.' },
  { icon: Scale, title: 'Solicitor-ready case pack', body: 'A clean PDF handover file with a "speak to a solicitor if…" escalation trigger.' },
];

const workflow: string[] = [
  'You start a guided interview',
  'ARIA builds a complete timeline',
  'Collects and organises your evidence',
  'Points to legislation that may be relevant',
  'Explains the law in plain English',
  'Sets out the general routes that may be available',
  'Prepares document checklists and draft letters for solicitor review',
  'Produces a solicitor-ready case file',
  'Tells you when to speak to a regulated professional',
];

const scopeLevels: {
  tone: 'green' | 'amber' | 'red';
  badge: string;
  title: string;
  body: string;
  items: string[];
}[] = [
  {
    tone: 'green',
    badge: 'What ARIA does',
    title: 'General information and preparation',
    body: 'ARIA asks questions, then helps you understand and prepare, you stay in control of every decision.',
    items: [
      'Explains the relevant law',
      'Points to applicable legislation',
      'Organises your evidence',
      'Drafts letters for solicitor review',
      'Builds timelines and chronologies',
      'Prepares draft forms for you to check and submit yourself',
      'Sets out general routes that may be available',
      'Produces a solicitor-ready case file',
    ],
  },
  {
    tone: 'amber',
    badge: 'Where we draw the line',
    title: 'Personalised legal advice',
    body: 'ARIA does not tell you what to decide. It informs, it does not direct.',
    items: [
      'No "accept this settlement"',
      'No "reject this contract"',
      'No "this clause is unenforceable"',
      'No "you have a 95% chance of winning"',
    ],
  },
  {
    tone: 'red',
    badge: 'Not what we do',
    title: 'Regulated legal practice',
    body: 'Regulated legal work is carried out only by a qualified solicitor, under a separate engagement between you and that solicitor.',
    items: [
      'Representing clients',
      'Filing proceedings on your behalf',
      'Negotiating legal settlements',
      'Appearing before courts or tribunals',
      'Holding itself out as a law firm',
      'Guaranteeing removal or any outcome',
    ],
  },
];

const PLAN_ICONS = [ShieldCheck, Users, Scale];
const packages = [
  ...PRICE_LADDER.map((plan, i) => ({
    name: plan.name as string,
    price: `£${plan.monthlyGbp}`,
    cadence: '/month',
    for: `${plan.features.join(', ')}.`,
    legalShield: `${plan.legalShield}.`,
    icon: PLAN_ICONS[i],
    featured: plan.id === 'individual',
  })),
  {
    name: 'Crisis Pack',
    price: 'Quoted on application', cadence: '',
    for: 'A separate one-off engagement: evidence pack, chronology, draft letter for solicitor review and a solicitor hand-off file.',
    legalShield: 'Not part of the monthly plans.',
    icon: AlertTriangle,
    featured: false,
  },
];

const LegalShieldPage = () => {
  const hero = useScrollReveal(0.1);
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'ARIA Legal Shield',
    serviceType: 'General legal information and evidence preparation',
    provider: { '@type': 'Organization', name: 'A.R.I.A™', url: 'https://www.ariaops.co.uk/' },
    areaServed: { '@type': 'Country', name: 'United Kingdom' },
    description:
      'General legal information, evidence organisation, chronology, document checklists, draft letters for solicitor review and solicitor referral. Not a law firm and not legal advice.',
    offers: packages.filter((p) => p.price.startsWith('£')).map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.price.replace('£', ''),
      priceCurrency: 'GBP',
      description: p.for,
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ariaops.co.uk/' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.ariaops.co.uk/services/legal-shield' },
      { '@type': 'ListItem', position: 3, name: 'ARIA Legal Shield' },
    ],
  };

  return (
    <PublicLayout>
      <Helmet>
        {/* Preload the AVIF hero so the LCP image is discovered before JS/CSS
            parse. AVIF-only preload avoids a duplicate WebP fetch on capable
            browsers; non-AVIF browsers fall back to the <picture> WebP/JPEG. */}
        <link
          rel="preload"
          as="image"
          type="image/avif"
          // @ts-expect-error imagesrcset/imagesizes are valid on preload links
          imagesrcset={CINEMATIC_VARIANTS.hero.avif}
          imagesizes="100vw"
          fetchpriority="high"
        />
      </Helmet>
      <SEO
        title="ARIA Legal Shield™: Legal Information and Evidence Preparation Before You See a Solicitor"
        description="General legal information, evidence organisation, chronology, document checklists, draft letters for solicitor review and solicitor referral. Included with Protect and Defend. Not a law firm, not legal advice."
        path="/services/legal-shield"
        jsonLd={[faqJsonLd, serviceJsonLd, breadcrumbJsonLd]}
      />

      <article className="text-foreground">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <CinematicImage variant="hero" priority className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.10),transparent_60%)]" aria-hidden />
          <div
            ref={hero.ref}
            className={`container relative mx-auto px-6 pt-28 pb-12 max-w-4xl transition-all duration-700 ${
              hero.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80">ARIA Legal Shield™: general legal information and evidence preparation</span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold mt-5 mb-6 leading-tight text-shadow">
              Make legal understanding accessible to everyone
            </h1>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                At ARIA, we believe that understanding your legal position should never depend solely
                on your ability to afford expensive legal fees.
              </p>
              <p>
                Every day, individuals, families, athletes, creators, homeowners and businesses face
                legal questions that leave them uncertain about their rights, responsibilities and the
                best course of action. For many, the first obstacle isn't the legal issue itself, it's
                the cost of knowing where they stand.
              </p>
              <p>
                That's why we created ARIA Legal Shield™. It gives you general legal information,
                organises your evidence, builds a chronology and document checklist, and prepares
                draft letters for a solicitor to review, so you are ready before you instruct one.
              </p>
              <p>
                Whether you're negotiating a contract, dealing with a dispute, protecting your
                reputation, resolving a consumer issue, challenging a parking charge, navigating
                employment concerns, managing a property dispute, preparing a sports management
                agreement or understanding business obligations, ARIA Legal Shield™ provides general
                information, structured preparation and a clear route to a qualified solicitor.
              </p>
              <p>
                Rather than replacing legal professionals, ARIA Legal Shield™ helps users become better
                prepared: saving time, reducing unnecessary costs and ensuring that when specialist
                legal advice is required, they approach it with organised evidence, clear timelines and
                professionally prepared documentation.
              </p>
              <p className="text-foreground font-medium">
                Because confidence should begin with clarity, not uncertainty.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/services/legal-shield/intake"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-7 py-3.5 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
              >
                Start your guided intake
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Button asChild size="lg" variant="outline">
                <a href="#packages">See packages</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Positioning notice */}
        <section className="container mx-auto px-6 pb-4 max-w-4xl">
          <div className="glass-card border-primary/40 p-6">
            <p className="text-muted-foreground leading-relaxed">
              {LEGAL_SHIELD_STATEMENT}
            </p>
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* What it helps you do */}
        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">What ARIA Legal Shield is</h2>
          <div className="grid sm:grid-cols-2 gap-3" data-testid="legal-shield-scope">
            {LEGAL_SHIELD_SCOPE.map((item) => (
              <div key={item.title} className="flex items-start gap-3 glass-card px-4 py-3 text-muted-foreground">
                <ShieldCheck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span><span className="block font-medium text-foreground">{item.title}</span>{item.body}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* What the product produces */}
        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <div className="glass-card border-primary/40 p-8">
            <Trophy className="h-8 w-8 text-primary mb-4" aria-hidden="true" />
            <h2 className="font-display text-3xl font-semibold mb-4">Legal Shield for sport and professional life</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">Athletes, fighters, creators and executives can organise impersonation, harassment, disputed sponsor claims, contracts and fight-week incident evidence. Prepare safeguarding referrals and an agreed agent, manager or promoter hand-off with consent. The same plan limits apply; legal advice remains with a separately instructed solicitor.</p>
            <Button asChild variant="outline"><Link to="/services/legal-shield/athletes">Explore athlete reputation Legal Shield <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </section>
        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">What the product produces</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {produces.map(({ icon: Icon, title, body }) => (
              <div key={title} className="glass-card p-6">
                <Icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* How it works - workflow */}
        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80 mb-3">How it works</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">From scattered facts to a solicitor-ready case file</h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-3xl">
            ARIA handles everything <span className="text-foreground font-medium">before</span> you
            instruct a solicitor: the preparation, organised in one place. You
            stay in control of every decision.
          </p>
          <ol className="space-y-3">
            {workflow.map((step, i) => (
              <li key={step} className="flex items-start gap-4 glass-card px-5 py-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary font-bold text-sm">
                  {i + 1}
                </span>
                <span className="text-muted-foreground pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* Escalation workflow */}
        <section className="container mx-auto px-6 py-12 max-w-5xl">
          <div className="text-center mb-10">
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80 mb-3">When the issue goes further</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">From Legal Shield to a qualified solicitor</h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
              Most matters stay inside Legal Shield: general information, preparation and solicitor-ready packs.
              When a case involves defamation, unlawful personal data, platform abuse or regulatory
              exposure, we refer you to a qualified solicitor and hand over an organised file.
            </p>
          </div>

          <div className="glass-card border-primary/30 p-6 md:p-10 mb-12">
            <LegalShieldEscalationWorkflow />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Triage inside Legal Shield',
                body: 'After the intake and case pack are built, ARIA flags whether the issue looks routine or is likely to need a regulated solicitor, for example defamation, data protection or a regulator complaint.',
              },
              {
                step: '02',
                title: 'Evidence transfers intact',
                body: 'The timeline, screenshots, documents, hash records and risk flags are kept together as a single organised file, so nothing has to be rebuilt.',
              },
              {
                step: '03',
                title: 'Solicitor referral',
                body: 'Where legal advice or formal action is needed, we refer you to a qualified solicitor. Any erasure request, letter before action or regulator complaint is decided and sent by you or your solicitor, not by ARIA.',
              },
              {
                step: '04',
                title: 'Reputation work alongside',
                body: 'Lawful removal requests and search work can run alongside any legal route. No removal or ranking outcome is guaranteed.',
              },
              {
                step: '05',
                title: 'Clear record',
                body: 'Each step is recorded with dates and sources. A summary is available to you or your solicitor on request.',
              },
              {
                step: '06',
                title: 'Loop back to protection',
                body: 'Once resolved, the outcome feeds back into your ARIA record, so future monitoring, threat scoring and case files already know what happened and what worked.',
              },
            ].map(({ step, title, body }) => (
              <div key={step} className="glass-card p-6">
                <span className="text-xs uppercase tracking-wider text-primary font-semibold">{step}</span>
                <h3 className="text-lg font-bold mt-2 mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/legal-defence-compliance">
                Explore Legal Defence & Compliance <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* Scope - what we do and don't do */}
        <section className="container mx-auto px-6 py-12 max-w-5xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-2">General information and preparation, not an "AI lawyer"</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            We are deliberate about scope. ARIA informs and prepares; it never directs your decisions
            or acts as a regulated legal practice. That clear boundary is what keeps you protected.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {scopeLevels.map(({ tone, badge, title, body, items }) => {
              const accent =
                tone === 'green'
                  ? 'border-primary/50'
                  : tone === 'amber'
                  ? 'border-amber-500/40'
                  : 'border-destructive/40';
              const dot =
                tone === 'green'
                  ? 'bg-primary'
                  : tone === 'amber'
                  ? 'bg-amber-500'
                  : 'bg-destructive';
              return (
                <div key={title} className={`glass-card ${accent} p-6 flex flex-col`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">{badge}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{body}</p>
                  <ul className="space-y-1.5 mt-auto">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* Solicitor network */}
        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <div className="glass-card border-primary/40 p-8 md:p-12">
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80 mb-3">Solicitor hand-off</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">When you do need a solicitor, they start hours ahead</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-3xl">
              Instead of handing a solicitor 400 random emails, ARIA hands them an organised case pack
              so their time goes on legal analysis, strategy and representation, not admin.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                'Timeline of events',
                'Evidence, indexed and timestamped',
                'Draft letters',
                'Contract summary',
                'Relevant legislation',
                'Witness list',
                'Supporting documents',
                'Plain-English issue summary',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-muted-foreground">
                  <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* Areas we support */}
        <section className="container mx-auto px-6 py-12 max-w-5xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-2">Areas ARIA Legal Shield™ can support</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            From everyday consumer issues to complex commercial matters, general information and
            structured preparation across the situations that matter most.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportAreas.map(({ icon: Icon, title, items, href, linkLabel }) => (
              <div key={title} className="glass-card p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="h-6 w-6 text-primary shrink-0" />
                  <h3 className="text-lg font-bold">{title}</h3>
                </div>
                <ul className="space-y-1.5 mb-6">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="mt-auto w-full group">
                  <Link to={href}>
                    {linkLabel}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* Legal Shield by plan */}
        <section id="plans" className="container mx-auto px-6 py-12 max-w-5xl scroll-mt-24">
          <LegalShieldPlanScope />
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        <section id="packages" className="container mx-auto px-6 py-12 max-w-4xl scroll-mt-24">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-2">Packages</h2>
          <p className="text-muted-foreground mb-8">Legal Shield has no separate fee. It is part of the A.R.I.A plans below. {BILLING_TERMS} <Link to="/pricing" className="text-primary underline">Compare the plans in full</Link>.</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {packages.map(({ icon: Icon, name, price, cadence, for: forWho, legalShield, featured }) => (
              <div
                key={name}
                className={`relative glass-card p-6 transition-all duration-300 ${
                  featured ? 'border-primary/60' : 'hover:border-primary/30'
                }`}
              >
                {featured && (
                  <span className="absolute -top-3 left-6 text-xs uppercase tracking-wider bg-primary text-primary-foreground px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}
                <Icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-1">{name}</h3>
                <p className="mb-3">
                  <span className={`font-display font-semibold ${price.startsWith('£') ? 'text-3xl md:text-4xl' : 'text-xl'}`}>{price}</span>
                  <span className="text-muted-foreground"> {cadence}</span>
                </p>
                <p className="text-muted-foreground leading-relaxed mb-3">{forWho}</p>
                <p className="text-sm text-muted-foreground mb-6">{legalShield}</p>
                <Button asChild variant={featured ? 'default' : 'outline'} className="w-full">
                  <Link to="/services/legal-shield/intake">{price.startsWith('£') ? `Get ${name}` : `Ask about ${name}`}</Link>
                </Button>
              </div>
            ))}
          </div>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* Reserved activities note */}
        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-6">Built to launch faster: and safer</h2>
          <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
            <p>
              In England & Wales, only certain activities are{' '}
              <strong className="text-foreground">reserved legal activities</strong>: conducting
              litigation, rights of audience, probate, conveyancing, notarial work and administering
              oaths. ARIA does not perform these and does not act as a solicitor or conduct legal
              proceedings unless partnered with a regulated firm.
            </p>
            <p>
              The SRA has authorised AI-driven law firms, but those are regulated legal practices.
              ARIA Legal Shield launches as a legal information and protection layer, giving you
              clarity, structure and preparation, so if you do need legal advice, you are ready.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-6 py-16 max-w-4xl">
          <div className="glass-card border-primary/30 p-10 md:p-14 text-center relative overflow-hidden">
            <CinematicImage variant="cta" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.12),transparent_70%)]" aria-hidden />
            <div className="relative">
              <Mail className="h-10 w-10 text-primary mx-auto mb-4" />
              <h2 className="font-display text-2xl md:text-4xl font-semibold mb-4">Take control before it escalates.</h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                Get clarity, organise your evidence and prepare a solicitor-ready case pack, before
                legal costs spiral.
              </p>
              <Link
                to="/services/legal-shield/intake"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-7 py-3.5 transition-all duration-300 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)]"
              >
                Start your guided intake
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>


        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* FAQ */}
        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`q-${i}`}>
                <AccordionTrigger className="text-left text-lg">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <div className="container mx-auto px-6 max-w-5xl"><SectionDivider /></div>

        {/* ARIA ecosystem */}
        <section className="container mx-auto px-6 py-12 max-w-5xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-2">Part of the wider ARIA ecosystem</h2>
          <p className="text-muted-foreground mb-8 max-w-3xl">
            Legal Shield is one layer of an integrated platform built to protect every part of your
            personal and professional life.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystem.map(({ icon: Icon, name, body }) => (
              <div
                key={name}
                className={`glass-card p-6 transition-all duration-300 ${
                  name === 'ARIA Legal Shield™' ? 'border-primary/60' : 'hover:border-primary/30'
                }`}
              >
                <Icon className="h-7 w-7 text-primary mb-3" />
                <h3 className="text-lg font-bold mb-1">{name}</h3>
                <p className="text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>



        {/* Related */}
        <section className="container mx-auto px-6 pb-20 max-w-4xl">
          <h2 className="font-display text-xl font-semibold mb-4">Related services</h2>
          <ul className="space-y-2 text-primary">
            <li><Link to="/services/brand-protection" className="hover:underline">→ Brand protection</Link></li>
            <li><Link to="/legal-defence-compliance" className="hover:underline">→ Legal defence & compliance</Link></li>
            <li><Link to="/crisis-reputation-management" className="hover:underline">→ Crisis reputation management</Link></li>
          </ul>
        </section>
      </article>
      <StickyPricingBar
        targetId="packages"
        label="ARIA Legal Shield™: included with Protect and Defend"
        ctaText="See packages"
      />
    </PublicLayout>
  );
};

export default LegalShieldPage;
