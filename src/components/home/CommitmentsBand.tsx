import React from 'react';
import Reveal, { Eyebrow } from './Reveal';
import { LAWFUL_COMMITMENTS } from '@/lib/brand';

const CommitmentsBand = () => (
  <section className="border-b border-border" data-testid="lawful-commitments">
    <Reveal className="container mx-auto px-6 py-16 md:py-20">
      <Eyebrow>Our commitments</Eyebrow>
      <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {LAWFUL_COMMITMENTS.map((c) => (
          <div key={c.title} className="border-t border-border pt-5">
            <dt className="font-display text-xl text-foreground">{c.title}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  </section>
);

export default CommitmentsBand;
