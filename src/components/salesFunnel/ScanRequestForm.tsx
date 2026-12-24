
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import EnquiryEmailReady from '@/components/forms/EnquiryEmailReady';
import { openEnquiryEmail, type EnquiryDraft } from '@/lib/enquiry';
import { ENQUIRY_EMAIL, ENQUIRY_MAILTO } from '@/lib/brand';

const ScanRequestForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draft, setDraft] = useState<EnquiryDraft | null>(null);
  const [saved, setSaved] = useState(false);

  // Track conversion events after successful form submission
  const trackConversionEvents = () => {
    // Facebook Pixel conversion tracking
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'Lead');
    }
    
    // Google Ads conversion tracking
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-CONVERSION_ID/label' // Replace with your actual conversion ID
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const full_name = formData.get('full_name') as string;
    const email = formData.get('email') as string;

    // Best-effort record. The request itself travels in the visitor's own email.
    let wasSaved = false;
    try {
      const { error } = await supabase
        .from('reputation_scan_submissions')
        .insert([{ full_name, email, keywords: '', status: 'new' }]);
      wasSaved = !error;
    } catch {
      wasSaved = false;
    }
    setSaved(wasSaved);
    trackConversionEvents();
    setDraft(
      openEnquiryEmail('A.R.I.A scan request', [
        ['Name', full_name],
        ['Email', email],
        ['Request', 'Please contact me about an A.R.I.A scan.'],
      ]),
    );
    setIsSubmitting(false);
  };

  return (
    <section id="scan-form" className="scroll-mt-20 bg-paper py-16 text-ink md:py-24">
      <div className="container mx-auto max-w-2xl px-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-slate">Scan request</p>
        <h2 className="mt-4 font-display text-3xl leading-tight text-ink md:text-5xl">Request an A.R.I.A™ scan</h2>
        <p className="mt-4 text-base leading-relaxed text-slate">
          Leave your name and email and we will prepare your request as an email for you to send.
        </p>

        {draft ? (
          <div className="mt-8 text-foreground">
            <EnquiryEmailReady draft={draft} saved={saved} onEdit={() => setDraft(null)} />
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="scan-full-name" className="block text-sm font-medium text-ink">Full name</label>
              <input
                id="scan-full-name"
                name="full_name"
                type="text"
                autoComplete="name"
                required
                className="mt-2 block h-12 w-full rounded-sm border border-slate/40 bg-transparent px-4 text-base text-ink placeholder:text-slate focus:border-ink focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="scan-email" className="block text-sm font-medium text-ink">Email address</label>
              <input
                id="scan-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 block h-12 w-full rounded-sm border border-slate/40 bg-transparent px-4 text-base text-ink placeholder:text-slate focus:border-ink focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-12 w-full rounded-sm bg-ink px-8 text-base font-medium text-paper hover:bg-ink/90 sm:w-auto"
            >
              {isSubmitting ? 'Preparing your email' : 'Prepare my scan request'}
            </Button>
            <p className="text-sm leading-relaxed text-slate">
              This prepares an email in your own email app to{' '}
              <a href={ENQUIRY_MAILTO} className="font-medium text-ink underline underline-offset-4">{ENQUIRY_EMAIL}</a>. Nothing is sent until you send it.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

export default ScanRequestForm;
