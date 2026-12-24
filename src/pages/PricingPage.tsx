import { Link } from 'react-router-dom';
import PublicLayout from '@/components/layout/PublicLayout';
import SEO from '@/components/seo/SEO';
import PricingSection from '@/components/sections/PricingSection';
import LegalShieldPlanScope from '@/components/services/LegalShieldPlanScope';
import { faqs } from '@/components/sections/FAQSection';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { PRICE_LADDER, SITE_URL } from '@/lib/brand';

/** Questions from the shared FAQ that concern price, billing, limits and Legal Shield. */
export const pricingFaqs = faqs.filter((f) => /pricing|renew|limits|Legal Shield|guarantee/i.test(f.question));

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pricingFaqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

const offersSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'A.R.I.A™ reputation monitoring and protection plans',
  provider: { '@type': 'Organization', name: 'A.R.I.A™', url: `${SITE_URL}/` },
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
  offers: PRICE_LADDER.map((plan) => ({
    '@type': 'Offer',
    name: plan.name,
    price: String(plan.monthlyGbp),
    priceCurrency: 'GBP',
    description: `${plan.features.join(', ')}. ${plan.legalShield}.`,
  })),
};

const PricingPage = () => (
  <PublicLayout>
    <SEO
      title="Pricing: Monitor, Protect and Defend | A.R.I.A™"
      description="A.R.I.A™ plans: Monitor £29, Protect £97 and Defend £397 per month, VAT-inclusive. 90-day initial period, then cancel with 30 days’ notice. See what each plan and Legal Shield includes."
      path="/pricing"
      jsonLd={[faqSchema, offersSchema]}
    />
    <div className="text-foreground">
      <header className="container mx-auto px-6 pt-28 max-w-3xl text-center">
        <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80">Pricing</span>
        <h1 className="font-display text-4xl md:text-6xl font-semibold mt-5 mb-6 leading-tight">A.R.I.A™ pricing</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Three monthly plans, with VAT included. These are the only published prices. Anything else is quoted on application.
        </p>
      </header>

      <PricingSection />

      <section className="container mx-auto px-6 pb-16 max-w-5xl">
        <LegalShieldPlanScope showLink />
      </section>

      <section className="container mx-auto px-6 pb-16 max-w-3xl">
        <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">Pricing questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {pricingFaqs.map((f, i) => (
            <AccordionItem key={f.question} value={`q-${i}`}>
              <AccordionTrigger className="text-left text-lg">{f.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed">{f.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-8 text-sm text-muted-foreground">
          See also <Link to="/services/legal-shield" className="text-primary underline">ARIA Legal Shield™</Link>, the{' '}
          <Link to="/terms" className="text-primary underline">terms</Link> and{' '}
          <Link to="/contact" className="text-primary underline">contact</Link>. Pricing and enterprise enquiries:{' '}
          <a href="mailto:simon@ariaops.co.uk" className="text-primary underline">simon@ariaops.co.uk</a>.
        </p>
      </section>
    </div>
  </PublicLayout>
);

export default PricingPage;
