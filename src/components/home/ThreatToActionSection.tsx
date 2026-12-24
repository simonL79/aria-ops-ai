import React from 'react';
import Reveal, { Eyebrow } from './Reveal';
import { AlertCard, EvidenceTimeline } from './BriefingVisuals';

const steps = [
  { title: 'Threat', body: 'A false, misleading or harmful item is found in public sources.' },
  { title: 'Evidence', body: 'It is captured with its source and added to your evidence log.' },
  { title: 'Owner', body: 'A named person is responsible for it.' },
  { title: 'Due date', body: 'A date is set for the next action.' },
  { title: 'Next step', body: 'One clear, lawful action: a correction request, a removal request or a referral.' },
];

const ThreatToActionSection = () => (
  <section id="how-it-works" className="scroll-mt-24 border-b border-border bg-card/40">
    <Reveal className="container mx-auto px-6 py-20 md:py-28">
      <div className="max-w-2xl">
        <Eyebrow>How a concern is handled</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-normal leading-tight text-foreground md:text-5xl">
          From threat to next step.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          An alert is only useful if somebody owns it. Every item follows the same path, so nothing is left
          as a worry without a plan.
        </p>
      </div>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-5" data-testid="threat-path">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-background p-6">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Step {i + 1}</span>
            <h3 className="mt-3 font-display text-2xl text-foreground">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <EvidenceTimeline />
        <AlertCard />
      </div>

      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        An owner, due date and next step are part of Protect and Defend. Monitor gives you the evidence log,
        an alert summary and self-serve next steps.
      </p>
    </Reveal>
  </section>
);

export default ThreatToActionSection;
