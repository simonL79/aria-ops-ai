import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BRAND_EXPANSION, FOUNDER } from '@/lib/brand';
import { BriefingCard } from '@/components/home/BriefingVisuals';
import { Eyebrow } from '@/components/home/Reveal';

const HEADLINE = 'Protect what the world believes about you.';

const HeroSection = () => (
  <section className="border-b border-border text-foreground">
    <div className="container mx-auto px-6 pb-20 pt-14 md:pb-28 md:pt-24 lg:pt-28">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Eyebrow>
            A.R.I.A™ <span className="text-muted-foreground">·</span> {BRAND_EXPANSION}
          </Eyebrow>

          <h1 className="mt-6 font-display text-[2.75rem] font-normal leading-[1.04] text-foreground sm:text-6xl lg:text-7xl">
            {HEADLINE}
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A.R.I.A™, the {BRAND_EXPANSION}, checks how search engines and AI assistants describe you,
            keeps the evidence, and turns each concern into a clear next step.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button asChild size="lg" className="h-12 rounded-sm px-7 text-sm font-medium tracking-wide">
              <Link to="/#assessment">Request a confidential assessment</Link>
            </Button>
            <Link
              to="/pricing"
              className="text-sm font-medium text-foreground underline decoration-primary/60 underline-offset-[6px] hover:decoration-primary"
            >
              Compare Monitor, Protect and Defend
            </Link>
          </div>

          <div className="mt-12 border-t border-border pt-6" data-testid="hero-founder">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-muted-foreground">Founder</p>
            <p className="mt-2 font-display text-2xl text-foreground">
              <Link to={FOUNDER.profilePath} className="hover:underline underline-offset-4">
                {FOUNDER.name}
              </Link>
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              <a href={FOUNDER.website} target="_blank" rel="me noopener" className="text-primary underline-offset-4 hover:underline">simon-lindsay.com</a>
              <span className="mx-2">·</span>
              <a href={FOUNDER.nnsm} target="_blank" rel="me noopener" className="underline-offset-4 hover:text-foreground hover:underline">nnsm.co.uk</a>
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <BriefingCard />
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
