
import React, { useEffect, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import PublicPagesProtection from '@/components/layout/PublicPagesProtection';
import PublicLayout from '@/components/layout/PublicLayout';
import HeroSection from '@/components/sections/HeroSection';

import ActiveFootprintSection from '@/components/sections/ActiveFootprintSection';
import ServicesSection from '@/components/sections/ServicesSection';
import EcosystemSection from '@/components/sections/EcosystemSection';
import SectionDivider from '@/components/ui/SectionDivider';
import SEO from '@/components/seo/SEO';
import { homeFaqSchema } from '@/components/sections/FAQSection';
import { FOUNDER_PERSON_SCHEMA } from '@/lib/brand';

// Below-the-fold sections — lazy-loaded so they don't block FCP / LCP
const HowItWorksSection = lazy(() => import('@/components/sections/HowItWorksSection'));
const TrustSection = lazy(() => import('@/components/sections/TrustSection'));
const PricingSection = lazy(() => import('@/components/sections/PricingSection'));
const FAQSection = lazy(() => import('@/components/sections/FAQSection'));
const ContactFormSection = lazy(() => import('@/components/sections/ContactFormSection'));
const CTASection = lazy(() => import('@/components/sections/CTASection'));
const SocialLinksSection = lazy(() => import('@/components/sections/SocialLinksSection'));
const AINewsFeedSection = lazy(() => import('@/components/sections/AINewsFeedSection'));
const ChatWidget = lazy(() => import('@/components/widgets/ChatWidget'));
const StickyPricingBar = lazy(() => import('@/components/widgets/StickyPricingBar'));

const HomePage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <PublicPagesProtection>
      <PublicLayout>
        <SEO
          title="A.R.I.A™ | Artificial Reputation Intelligence Agent"
          description="A.R.I.A™ is the Artificial Reputation Intelligence Agent founded by Simon Lindsay. Lawful reputation monitoring, protection and legal preparation support for individuals and organisations."
          path="/"
          jsonLd={[homeFaqSchema, FOUNDER_PERSON_SCHEMA]}
        />
        <div className="text-foreground min-h-screen">
          <HeroSection />

          <ActiveFootprintSection />
          <SectionDivider glow />
          <ServicesSection />
          <SectionDivider glow />
          <EcosystemSection />
          <Suspense fallback={null}>
            <AINewsFeedSection />
            <SectionDivider glow />
            <HowItWorksSection />
            <TrustSection />
            <SectionDivider glow />
            <PricingSection />
            <FAQSection />
            <SectionDivider />
            <ContactFormSection />
            <CTASection />
            <SocialLinksSection />
          </Suspense>
        </div>
        <Suspense fallback={null}>
          <ChatWidget />
          <StickyPricingBar
            targetId="pricing"
            label="Protect your reputation — plans from £29/mo"
            ctaText="View plans"
          />
        </Suspense>
      </PublicLayout>
    </PublicPagesProtection>
  );
};

export default HomePage;
