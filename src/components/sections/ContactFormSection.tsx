
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { z } from 'zod';
import EnquiryEmailReady from '@/components/forms/EnquiryEmailReady';
import { openEnquiryEmail, type EnquiryDraft } from '@/lib/enquiry';
import { ENQUIRY_EMAIL, ENQUIRY_MAILTO } from '@/lib/brand';

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  companyEmail: z.string().trim().email('Please enter a valid email'),
  company: z.string().trim().max(100).optional(),
  phoneNumber: z.string().trim().max(30).optional(),
  details: z.string().trim().min(10, 'Please provide at least 10 characters of detail').max(2000),
});

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyEmail: '',
    company: '',
    phoneNumber: '',
    details: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draft, setDraft] = useState<EnquiryDraft | null>(null);
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      toast.error(result.error.errors[0].message);
      return;
    }

    setIsSubmitting(true);
    // Best-effort record. The enquiry itself travels in the visitor's own email.
    let wasSaved = false;
    try {
      const nameParts = formData.fullName.trim().split(/\s+/);
      const { error } = await supabase.from('contact_submissions').insert({
        id: crypto.randomUUID(),
        first_name: nameParts[0] || '',
        last_name: nameParts.slice(1).join(' ') || '-',
        email: formData.companyEmail.trim(),
        company: formData.company.trim() || null,
        message: formData.details.trim(),
      });
      wasSaved = !error;
    } catch {
      wasSaved = false;
    }
    setSaved(wasSaved);
    setDraft(
      openEnquiryEmail('Confidential brief: risk assessment request', [
        ['Name', formData.fullName],
        ['Email', formData.companyEmail],
        ['Company', formData.company],
        ['Phone', formData.phoneNumber],
        ['Details', formData.details],
      ]),
    );
    setIsSubmitting(false);
  };

  const inputClasses = "bg-secondary border-border text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none";

  return (
    <section className="bg-background py-28 md:py-36">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80">
              Confidential intake
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground mt-4">
              Get a comprehensive assessment of your digital risk profile. Our experts identify vulnerabilities and provide a strategic roadmap.
            </h2>
          </div>

          {draft && (
            <EnquiryEmailReady draft={draft} saved={saved} onEdit={() => setDraft(null)} />
          )}
          <div className={draft ? 'hidden' : 'glass-card p-8'}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Full Name *</label>
                <Input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Company Email *</label>
                <Input
                  name="companyEmail"
                  type="email"
                  value={formData.companyEmail}
                  onChange={handleChange}
                  placeholder="your.email@company.com"
                  required
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Company</label>
                <Input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Phone Number</label>
                <Input
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Optional"
                  className={inputClasses}
                />
              </div>

              <div>
                <label className="text-foreground text-sm font-medium mb-2 block">Brief Details *</label>
                <Textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Briefly describe your needs or concerns..."
                  rows={4}
                  required
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <Button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 text-lg font-semibold rounded-xl hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-300"
              >
                {isSubmitting ? 'Preparing...' : 'Prepare email to A.R.I.A'}
              </Button>

              <p className="text-muted-foreground text-xs text-center">
                This prepares an email in your own email app, addressed to{' '}
                <a href={ENQUIRY_MAILTO} className="text-primary underline">{ENQUIRY_EMAIL}</a>. Nothing is sent
                until you send it.
              </p>
            </form>
          </div>

          <div className="text-center mt-8">
            <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} A.R.I.A, All Reputation Rights Reserved</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
