import React from 'react';
import Reveal, { Eyebrow } from '@/components/home/Reveal';

const STEPS = [
  {
    n: '01',
    title: 'Monitor',
    body: 'A.R.I.A™ checks the public surfaces that shape your reputation, including search results, AI assistant answers, news, social platforms and forums, on the schedule set by your plan.',
  },
  {
    n: '02',
    title: 'Record and score',
    body: 'Each concern is logged with its source and scored for severity and category, so there is evidence behind every alert.',
  },
  {
    n: '03',
    title: 'Plan the correction',
    body: 'Concerns are turned into a clear next step. On Protect and Defend that includes a correction plan with an owner and a due date, and on Defend lawful correction or removal requests. No outcome is guaranteed.',
  },
  {
    n: '04',
    title: 'Legal Shield',
    body: 'When a concern may need legal input, ARIA Legal Shield™ organises evidence and prepares draft letters and a case file for a qualified solicitor to review.',
  },
];

const HowItWorksSection = () => (
  <section id="how-it-works" className="py-16 md:py-24">
    <div className="container mx-auto px-6">
      <Reveal>
        <Eyebrow>The method</Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight text-foreground md:text-5xl">
          From concern to next step
        </h2>
      </Reveal>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.n} className="bg-card p-7 md:p-8">
            <span className="font-display text-3xl text-primary">{step.n}</span>
            <h3 className="mt-4 font-display text-2xl text-foreground">{step.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowItWorksSection;
