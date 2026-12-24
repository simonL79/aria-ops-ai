import React, { useEffect, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import PublicPagesProtection from '@/components/layout/PublicPagesProtection';
import PublicLayout from '@/components/layout/PublicLayout';
import HeroSection from '@/components/sections/HeroSection';
import AiAnswerSection from '@/components/home/AiAnswerSection';
import ThreatToActionSection from '@/components/home/ThreatToActionSection';
import LegalShieldSportSection from '@/components/home/LegalShieldSportSection';
import CommitmentsBand from '@/components/home/CommitmentsBand';
import PricingSection from '@/components/sections/PricingSection';
import FAQSection, { homeFaqSchema } from '@/components/sections/FAQSection';
import ContactFormSection from '@/components/sections/ContactFormSection';
import SEO from '@/components/seo/SEO';
import { FOUNDER_PERSON_SCHEMA } from '@/lib/brand';

const ChatWidget = lazy(() => import('@/components/widgets/ChatWidget'));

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
        <div className="min-h-screen text-foreground">
          <HeroSection />
          <AiAnswerSection />
          <ThreatToActionSection />
          <LegalShieldSportSection />
          <PricingSection />
          <CommitmentsBand />
          <FAQSection />
          <ContactFormSection />
        </div>
        <Suspense fallback={null}>
          <ChatWidget />
        </Suspense>
      </PublicLayout>
    </PublicPagesProtection>
  );
};

export default HomePage;
