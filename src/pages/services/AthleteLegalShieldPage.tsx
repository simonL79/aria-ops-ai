import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Users, FileText } from 'lucide-react';
import PublicLayout from '@/components/layout/PublicLayout';
import SEO from '@/components/seo/SEO';
import LegalShieldPlanScope from '@/components/services/LegalShieldPlanScope';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ATHLETE_LEGAL_SHIELD_PATH, athleteLegalShieldUseCases, athleteLegalShieldFaqs } from '@/lib/athleteLegalShield';
import { BILLING_TERMS, BRAND_EXPANSION, FOUNDER, LEGAL_SHIELD_STATEMENT, SITE_URL } from '@/lib/brand';

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: athleteLegalShieldFaqs.map(({ q, a }) => ({
    '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function AthleteLegalShieldPage() {
  return (
    <PublicLayout>
      <SEO
        title="Athlete Reputation Legal Shield: Sport and Professionals | A.R.I.A™"
        description="Legal Shield for athletes, fighters, creators and executives: evidence organisation, fight-week chronology and consent-based team hand-off. General information, not legal advice."
        path={ATHLETE_LEGAL_SHIELD_PATH}
        jsonLd={[faqSchema, {
          '@context': 'https://schema.org', '@type': 'Service',
          name: 'A.R.I.A™ Athlete Reputation Legal Shield',
          url: `${SITE_URL}${ATHLETE_LEGAL_SHIELD_PATH}`,
          serviceType: 'General legal information and reputation evidence preparation',
          description: LEGAL_SHIELD_STATEMENT,
          provider: { '@type': 'Organization', name: 'A.R.I.A™', url: SITE_URL },
        }]}
      />
      <article className="text-foreground">
        <header className="container mx-auto max-w-5xl px-6 pt-28 pb-12">
          <p className="text-sm uppercase tracking-widest text-primary mb-5">Sport, talent and professional life</p>
          <h1 className="font-display text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mb-6">Athlete reputation Legal Shield</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-6">Clear records. Informed next steps. A prepared team. For athletes, fighters, creators, executives and the professionals around them, Legal Shield helps organise reputation concerns before a solicitor is instructed.</p>
          <p className="text-sm text-muted-foreground mb-8">A.R.I.A™ means {BRAND_EXPANSION}. Founded by <Link to={FOUNDER.profilePath} className="text-primary underline">Simon Lindsay</Link>.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/pricing">Compare Monitor, Protect and Defend <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/services/legal-shield">Explore Legal Shield</Link></Button>
          </div>
          <p className="mt-8 border-l-2 border-primary pl-5 text-muted-foreground leading-relaxed">{LEGAL_SHIELD_STATEMENT}</p>
        </header>

        <section className="container mx-auto max-w-5xl px-6 py-12">
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-4">Practical support for public-facing careers</h2>
          <p className="text-muted-foreground mb-8">Illustrative situations, not client stories. Support stays within your plan allowance, with legal decisions left to you and your solicitor.</p>
          <div className="grid md:grid-cols-2 gap-5">
            {athleteLegalShieldUseCases.map(({ title, body }) => (
              <div key={title} className="glass-card p-6">
                <ShieldCheck className="h-6 w-6 text-primary mb-4" aria-hidden="true" />
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-muted-foreground leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto max-w-5xl px-6 py-12">
          <LegalShieldPlanScope />
          <p className="mt-6 text-sm text-muted-foreground">{BILLING_TERMS} Monitoring frequency is not a response-time promise.</p>
        </section>

        <section className="container mx-auto max-w-5xl px-6 py-12">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-8">
              <Users className="h-7 w-7 text-primary mb-4" aria-hidden="true" />
              <h2 className="text-2xl font-semibold mb-4">Your team, with your consent</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Agree who needs the file, why they need it and which material can be shared. An agent, manager or promoter can receive an agreed factual summary; legal assessment belongs to a qualified solicitor under a separate engagement.</p>
              <p className="text-muted-foreground leading-relaxed">Preparation does not automatically send evidence, appoint a representative or create a solicitor-client relationship.</p>
            </div>
            <div className="glass-card p-8">
              <FileText className="h-7 w-7 text-primary mb-4" aria-hidden="true" />
              <h2 className="text-2xl font-semibold mb-4">Safety comes before reputation work</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">If someone is in immediate danger in the UK, call 999. For safeguarding concerns, contact the appropriate club or governing-body safeguarding lead or statutory service. Do not wait for monitoring or share sensitive material involving children through a general enquiry.</p>
              <p className="text-muted-foreground leading-relaxed">Legal Shield can help organise a factual referral summary. It is not an emergency service or a safeguarding investigation. Legally required disclosures are not prevented by team-sharing consent.</p>
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-5xl px-6 py-12">
          <div className="glass-card border-primary/40 p-8">
            <h2 className="text-2xl font-semibold mb-4">Connected to Simon Lindsay’s sports and commercial positioning</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">Explore Simon’s boxing and commercial-strategy work alongside his NNSM website. Legal Shield complements an existing professional team; it does not replace an agent, manager, promoter, safeguarding lead or solicitor.</p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-primary">
              <Link to="/simon-lindsay/boxing" className="underline">Simon Lindsay: boxing and BKFC</Link>
              <Link to="/simon-lindsay/commercial-strategist" className="underline">Commercial strategy</Link>
              <a href={FOUNDER.nnsm} target="_blank" rel="noopener noreferrer" className="underline">NNSM website</a>
              <a href={FOUNDER.website} target="_blank" rel="noopener noreferrer" className="underline">Simon Lindsay website</a>
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-4xl px-6 pt-12 pb-20">
          <h2 className="font-display text-3xl font-semibold mb-8">Sports and professional Legal Shield questions</h2>
          <Accordion type="single" collapsible>
            {athleteLegalShieldFaqs.map(({ q, a }, i) => (
              <AccordionItem key={q} value={`sports-${i}`}>
                <AccordionTrigger className="text-left text-lg">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </article>
    </PublicLayout>
  );
}