
import React, { useState } from 'react';
import PublicLayout from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';
import SEO from '@/components/seo/SEO';
import RelatedLinks, { CORE_LINKS } from '@/components/seo/RelatedLinks';
import EnquiryEmailReady from '@/components/forms/EnquiryEmailReady';
import { openEnquiryEmail, type EnquiryDraft } from '@/lib/enquiry';
import { ENQUIRY_EMAIL, ENQUIRY_MAILTO } from '@/lib/brand';
import { ENQUIRY_CONTACT_POINT, SITE_URL } from '@/lib/brand';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [draft, setDraft] = useState<EnquiryDraft | null>(null);
  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDraft(
      openEnquiryEmail(form.subject.trim() || 'Enquiry from the A.R.I.A website', [
        ['Name', form.name],
        ['Email', form.email],
        ['Subject', form.subject],
        ['Message', form.message],
      ]),
    );
  };
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'A.R.I.A™',
      email: ENQUIRY_EMAIL,
      contactPoint: ENQUIRY_CONTACT_POINT,
    },
  };

  return (
    <PublicLayout>
      <SEO
        title="Contact A.R.I.A™, Reputation Intelligence Specialists UK"
        description="Speak to A.R.I.A™ about online reputation defence, threat detection and narrative protection. UK-based reputation intelligence experts."
        path="/contact"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <div className="min-h-screen text-foreground py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">Contact A.R.I.A™</h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Get in touch with our reputation intelligence experts
            </p>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8 text-center">
                <div className="flex flex-col items-center space-y-4">
                  <Mail className="h-6 w-6 text-primary" />
                  <div>
                    <h2 className="font-sans text-lg font-semibold mb-2 text-foreground">Email Us</h2>
                    <a href={ENQUIRY_MAILTO} data-testid="contact-email" className="text-primary underline break-all">{ENQUIRY_EMAIL}</a>
                  </div>
                </div>
                
                <div className="flex flex-col items-center space-y-4">
                  <Phone className="h-6 w-6 text-primary" />
                  <div>
                    <h2 className="font-sans text-lg font-semibold mb-2 text-foreground">Call Us</h2>
                    <p className="text-muted-foreground">Available upon request</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-center space-y-4">
                  <MapPin className="h-6 w-6 text-primary" />
                  <div>
                    <h2 className="font-sans text-lg font-semibold mb-2 text-foreground">Locations</h2>
                    <p className="text-muted-foreground">United Kingdom</p>
                    <p className="text-muted-foreground">New York</p>
                    <p className="text-muted-foreground">Los Angeles</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-2 text-foreground">Send us a message</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  This form prepares an email in your own email app, addressed to{' '}
                  <a href={ENQUIRY_MAILTO} className="text-primary underline">{ENQUIRY_EMAIL}</a>. Nothing is sent
                  until you send it.
                </p>
                {draft && <EnquiryEmailReady draft={draft} onEdit={() => setDraft(null)} />}
                <form onSubmit={onSubmit} className={draft ? 'hidden' : 'space-y-6'}>
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium mb-2 text-muted-foreground">Name</label>
                    <input id="contact-name" name="name" type="text" required maxLength={100} value={form.name} onChange={onChange} className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder:text-muted-foreground" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="contact-email-input" className="block text-sm font-medium mb-2 text-muted-foreground">Email</label>
                    <input id="contact-email-input" name="email" type="email" required maxLength={255} value={form.email} onChange={onChange} className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder:text-muted-foreground" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-medium mb-2 text-muted-foreground">Subject</label>
                    <input id="contact-subject" name="subject" type="text" maxLength={150} value={form.subject} onChange={onChange} className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder:text-muted-foreground" placeholder="How can we help?" />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium mb-2 text-muted-foreground">Message</label>
                    <textarea id="contact-message" name="message" rows={5} required maxLength={2000} value={form.message} onChange={onChange} className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-primary text-foreground placeholder:text-muted-foreground" placeholder="Tell us about your needs..." />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3">
                    Prepare email
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RelatedLinks links={[CORE_LINKS.pricing, CORE_LINKS.howItWorks, CORE_LINKS.legalShield, CORE_LINKS.founder]} />
    </PublicLayout>
  );
};

export default ContactPage;
