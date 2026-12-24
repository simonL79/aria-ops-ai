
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
import { Eyebrow } from '@/components/home/Reveal';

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

  const inputClasses = "h-12 rounded-sm border-border bg-background text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-primary";

  return (
    <section id="assessment" className="scroll-mt-24" data-testid="assessment">
      <div className="container mx-auto px-6 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Confidential assessment</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-normal leading-tight text-foreground md:text-5xl">
              Tell us what concerns you.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A short note is enough to begin.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              This form prepares an email in your own email app, addressed to{' '}
              <a href={ENQUIRY_MAILTO} className="text-primary underline underline-offset-4">{ENQUIRY_EMAIL}</a>. Nothing is sent
              until you send it. You can also write to that address directly.
            </p>
          </div>

          <div className="lg:col-span-7">
          {draft && (
            <EnquiryEmailReady draft={draft} saved={saved} onEdit={() => setDraft(null)} />
          )}
          <div className={draft ? 'hidden' : 'rounded-md border border-border bg-card p-6 md:p-8'}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="assessment-fullName" className="mb-2 block text-sm font-medium text-foreground">Full name</label>
                <Input
                  id="assessment-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="assessment-companyEmail" className="mb-2 block text-sm font-medium text-foreground">Email</label>
                <Input
                  id="assessment-companyEmail"
                  name="companyEmail"
                  type="email"
                  autoComplete="email"
                  value={formData.companyEmail}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="assessment-company" className="mb-2 block text-sm font-medium text-foreground">Company or organisation (optional)</label>
                <Input
                  id="assessment-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={handleChange}
                  
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="assessment-phoneNumber" className="mb-2 block text-sm font-medium text-foreground">Phone number (optional)</label>
                <Input
                  id="assessment-phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="assessment-details" className="mb-2 block text-sm font-medium text-foreground">Brief details</label>
                <Textarea
                  id="assessment-details"
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows={5}
                  required
                  className={`${inputClasses} h-auto resize-none`}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-sm text-sm font-medium tracking-wide"
              >
                {isSubmitting ? 'Preparing...' : 'Prepare email to A.R.I.A'}
              </Button>

              <p className="text-xs text-muted-foreground">
                Pressing the button opens your email app with these details addressed to {ENQUIRY_EMAIL}.
              </p>
            </form>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
