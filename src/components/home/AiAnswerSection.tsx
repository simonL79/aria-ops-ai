import React from 'react';
import Reveal, { Eyebrow } from './Reveal';
import { AiAnswerPanel } from './BriefingVisuals';

const points = [
  { title: 'We ask the questions people ask', body: 'A.R.I.A™ puts plain questions about you to AI assistants and search engines, the way a client, employer, sponsor or journalist might.' },
  { title: 'We record what comes back', body: 'Each answer is saved to your evidence log, marked as accurate, out of date or unsupported.' },
  { title: 'We show you what can be done', body: 'Where a description is wrong, you see the lawful routes to ask for a correction. No outcome is guaranteed.' },
];

const AiAnswerSection = () => (
  <section id="ai-answers" className="scroll-mt-24 border-b border-border">
    <Reveal className="container mx-auto px-6 py-20 md:py-28">
      <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Eyebrow>AI descriptions</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-normal leading-tight text-foreground md:text-5xl">
            What AI says about you.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            AI assistants now describe people and organisations in a sentence or two. That summary may be
            accurate, out of date, or drawn from a source that was never reliable.
          </p>
          <ol className="mt-10 space-y-8">
            {points.map((p, i) => (
              <li key={p.title} className="flex gap-5">
                <span className="font-display text-2xl leading-none text-primary" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-6 lg:pt-10">
          <AiAnswerPanel />
        </div>
      </div>
    </Reveal>
  </section>
);

export default AiAnswerSection;
