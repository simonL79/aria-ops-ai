import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { LEGAL_SHIELD_STATEMENT } from '@/lib/brand';

const evidenceSteps = [
  { title: 'Preserve the evidence', body: 'Keep the source, screenshots and relevant documents together.' },
  { title: 'Build the chronology', body: 'Organise events by date, with a clear record of what happened.' },
  { title: 'Prepare the file', body: 'Use document checklists and draft letters for solicitor review.' },
  { title: 'Hand off to a solicitor', body: 'An organised file for a qualified solicitor, under a separate engagement.' },
];

const examples = [
  { title: 'Sport & fight week', body: 'Impersonation, fake accounts, fight-week incident evidence and false claims affecting sponsors.' },
  { title: 'Creators & industry', body: 'Defamation, harassment, contract and document organisation, and media or social evidence preservation.' },
  { title: 'Your professional team', body: 'Hand-off to an agent, manager or promoter with your consent. Safeguarding referrals where appropriate.' },
];

/** Light editorial panel. The process is guidance, not a client case or outcome claim. */
const LegalShieldSportSection = () => (
  <section id="legal-shield" className="scroll-mt-24 bg-paper text-ink" data-testid="home-legal-shield">
    <Reveal className="container mx-auto px-6 py-20 md:py-28">
      <div className="flex flex-col justify-between gap-8 border-b border-ink/20 pb-10 lg:flex-row lg:items-end lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate">ARIA Legal Shield™ · Evidence & preparation</p>
          <h2 className="mt-5 font-display text-4xl font-normal leading-tight md:text-5xl">
            Legal Shield for sport and industry.
          </h2>
        </div>
        <p className="max-w-md text-base leading-relaxed text-slate lg:pb-1">
          For athletes, fighters, creators and industry professionals. General legal information,
          an organised evidence record and a clear hand-off to a qualified solicitor.
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <h3 className="font-display text-3xl font-normal">From evidence to solicitor review</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
            A preparation pathway, not a promise of legal action or an outcome. What is included depends on your plan.
          </p>
          <ol className="mt-8" data-testid="legal-evidence-timeline">
            {evidenceSteps.map((step, i) => (
              <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                {i < evidenceSteps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-9 w-px bg-ink/20" />}
                <span aria-hidden="true" className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/25 bg-primary/20 font-display text-lg text-ink">{i + 1}</span>
                <div className="pt-0.5">
                  <h4 className="font-display text-xl font-normal">{step.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="border-t border-ink/20 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" aria-label="Sport and industry examples">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate">Where preparation helps</p>
          <div className="mt-6 space-y-7">
            {examples.map((example) => (
              <div key={example.title}>
                <h3 className="font-display text-2xl font-normal">{example.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{example.body}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <div className="mt-12 border-y border-ink/20 py-6 md:mt-14">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate">Clear professional boundaries</p>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate">{LEGAL_SHIELD_STATEMENT}</p>
      </div>
      <div className="mt-8 flex flex-col gap-5 text-sm font-medium sm:flex-row sm:flex-wrap sm:gap-x-8">
        <Link to="/services/legal-shield/athletes" className="inline-flex min-h-11 items-center underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink">Legal Shield for sport</Link>
        <Link to="/services/legal-shield" className="inline-flex min-h-11 items-center underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink">How Legal Shield works</Link>
        <Link to="/services/legal-shield#plans" className="inline-flex min-h-11 items-center underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink">Legal Shield by plan</Link>
      </div>
    </Reveal>
  </section>
);

export default LegalShieldSportSection;
