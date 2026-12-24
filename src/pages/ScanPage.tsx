
import React from 'react';
import PublicLayout from '@/components/layout/PublicLayout';
import ConcernSubmissionForm from '@/components/forms/ConcernSubmissionForm';
import SEO from '@/components/seo/SEO';
import RelatedLinks, { CORE_LINKS } from '@/components/seo/RelatedLinks';

const ScanPage = () => {
  return (
    <PublicLayout>
      <SEO
        title="Request a Reputation Scan | A.R.I.A™"
        description="Report a concern and request an initial view of online threats, impersonation risks and harmful content affecting you or your brand."
        path="/scan"
      />
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-6">
          <ConcernSubmissionForm />
        </div>
      </div>
      <RelatedLinks links={[CORE_LINKS.howItWorks, CORE_LINKS.pricing, CORE_LINKS.legalShield, CORE_LINKS.contact]} />
    </PublicLayout>
  );
};

export default ScanPage;
