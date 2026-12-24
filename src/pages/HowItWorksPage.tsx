import React from 'react';
import PublicLayout from '@/components/layout/PublicLayout';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import EnhancedCTASection from '@/components/sections/EnhancedCTASection';
import ScanRequestForm from '@/components/salesFunnel/ScanRequestForm';
import SEO from '@/components/seo/SEO';
import { Eyebrow } from '@/components/home/Reveal';
import { BRAND_EXPANSION } from '@/lib/brand';

const HowItWorksPage = () => {
  return (
    <PublicLayout>
      <SEO
        title="How A.R.I.A™ Works, from concern to next step"
        description="How A.R.I.A™, the Artificial Reputation Intelligence Agent, checks what search engines and AI assistants say about you, keeps the evidence and sets a clear next step."
        path="/how-it-works"
      />
      <section className="container mx-auto px-6 pb-4 pt-16 md:pt-24">
        <div className="max-w-3xl">
          <Eyebrow>How it works</Eyebrow>
          <h1 className="mt-5 font-display text-4xl leading-tight text-foreground md:text-6xl">How A.R.I.A™ works</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            A.R.I.A™, the {BRAND_EXPANSION}, checks how search engines and AI assistants describe you, keeps the
            evidence, and turns each concern into a clear next step.
          </p>
        </div>
      </section>

      <HowItWorksSection />
      <EnhancedCTASection />
      <ScanRequestForm />
    </PublicLayout>
  );
};

export default HowItWorksPage;
