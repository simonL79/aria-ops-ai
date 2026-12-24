import React from 'react';
import SEO from '@/components/seo/SEO';
import PublicLayout from '@/components/layout/PublicLayout';
import RelatedLinks, { CORE_LINKS } from '@/components/seo/RelatedLinks';

const Features = () => {
  return (
    <PublicLayout>
      <SEO
        title="Features: A.R.I.A™ Reputation & Legal Intelligence"
        description="A.R.I.A™ features: AI reputation monitoring, threat detection, narrative defence, identity protection, search positioning and legal case preparation support."
        path="/features"
      />
      <div className="flex items-center justify-center px-6 py-24 text-foreground">
        <div className="max-w-md w-full glass-card p-8 text-center">
          <h1 className="text-2xl font-display font-bold mb-4 text-foreground">Features</h1>
          <p className="text-muted-foreground">
            A.R.I.A™ brings together AI reputation monitoring and legal preparation support, from threat detection and narrative defence to evidence packs prepared for solicitor review.
          </p>
        </div>
      </div>
      <RelatedLinks heading="Explore A.R.I.A™" links={[CORE_LINKS.howItWorks, CORE_LINKS.aiReadiness, CORE_LINKS.legalShield, CORE_LINKS.pricing]} />
    </PublicLayout>
  );
};

export default Features;
