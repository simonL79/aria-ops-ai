import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal, { Eyebrow } from '@/components/home/Reveal';
import { BILLING_TERMS } from '@/lib/brand';

const NEXT = [
  {
    title: 'Compare the plans',
    body: 'Monitor, Protect and Defend, side by side, with what each includes.',
    to: '/pricing',
    label: 'View pricing',
  },
  {
    title: 'Legal Shield',
    body: 'General legal information, evidence organisation and solicitor hand-off. Not a law firm and not legal advice.',
    to: '/services/legal-shield',
    label: 'Read about Legal Shield',
  },
  {
    title: 'Speak in confidence',
    body: 'Tell us what concerns you. Your enquiry is prepared as an email for you to send.',
    to: '/#assessment',
    label: 'Confidential assessment',
  },
];

const EnhancedCTASection = () => (
  <section id="enhanced-cta" className="border-t border-border py-16 md:py-24">
    <div className="container mx-auto px-6">
      <Reveal>
        <Eyebrow>Next</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight text-foreground md:text-5xl">
          Where to go from here
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {NEXT.map((item) => (
          <div key={item.title} className="flex flex-col border-t border-primary/50 pt-6">
            <h3 className="font-display text-2xl text-foreground">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            <Link
              to={item.to}
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {item.label} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">{BILLING_TERMS}</p>
    </div>
  </section>
);

export default EnhancedCTASection;
