import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { LEGAL_SHIELD_SCOPE, LEGAL_SHIELD_STATEMENT } from '@/lib/brand';

const useCases = [
  'Impersonation and fake accounts',
  'Defamation',
  'Harassment',
  'False claims that damage a sponsor relationship',
  'Fight-week incident evidence',
  'Media and social evidence preservation',
  'Hand-off to your agent, manager or promoter, with your consent',
];

/** Off-white editorial panel: navy text on paper. */
const LegalShieldSportSection = () => (
  <section id="legal-shield" className="scroll-mt-24 bg-paper text-ink" data-testid="home-legal-shield">
    <Reveal className="container mx-auto px-6 py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/70">ARIA Legal Shield™</p>
          <h2 className="mt-5 font-display text-4xl font-normal leading-tight md:text-5xl">
            Legal Shield for sport and industry.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">
            For athletes, fighters and industry professionals whose name is their livelihood. Legal Shield
            gets your evidence in order, so a solicitor can act on it without starting from nothing.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Link
              to="/services/legal-shield/athletes"
              className="inline-flex h-12 items-center justify-center rounded-sm bg-ink px-7 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-ink/90"
            >
              Legal Shield for sport
            </Link>
            <Link to="/services/legal-shield" className="text-sm font-medium underline decoration-ink/40 underline-offset-[6px] hover:decoration-ink">
              How Legal Shield works
            </Link>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
          <div>
            <h3 className="border-b border-ink/20 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/70">What it is</h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              {LEGAL_SHIELD_SCOPE.map((item) => (
                <li key={item.title}>{item.title}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="border-b border-ink/20 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/70">Where it helps</h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              {useCases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="mt-14 max-w-4xl border-t border-ink/20 pt-6 text-sm leading-relaxed text-ink/80">
        {LEGAL_SHIELD_STATEMENT} What is included depends on your plan:{' '}
        <Link to="/services/legal-shield#plans" className="underline underline-offset-4">see Legal Shield by plan</Link>.
      </p>
    </Reveal>
  </section>
);

export default LegalShieldSportSection;
