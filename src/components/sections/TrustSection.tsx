
import React from 'react';
import { Shield, Clock, Brain, Lock, Users, Trophy, Briefcase, Crown } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { LAWFUL_COMMITMENTS } from '@/lib/brand';

const TrustSection = () => {
  const { ref, visible } = useScrollReveal(0.1);

  const sectors = [
    { icon: Trophy, label: 'Athletes & Sports Figures' },
    { icon: Briefcase, label: 'Founders & Executives' },
    { icon: Crown, label: 'Public Figures & Media' },
    { icon: Users, label: 'Family Offices & UHNW' },
  ];

  const methodology = [
    { icon: Brain, title: 'AI Signal Monitoring', desc: 'Ongoing monitoring of public sources such as search, news, social platforms, reviews and forums.' },
    { icon: Shield, title: 'Threat Classification', desc: 'AI-supported severity scoring, with human review of flagged items.' },
    { icon: Clock, title: 'Prioritised Response', desc: 'Urgent matters are prioritised. Response times depend on the situation and are agreed with you at onboarding.' },
    { icon: Lock, title: 'Private Onboarding', desc: 'Confidential intake, with an NDA available on request. No public client lists.' },
  ];

  return (
    <section className="py-28 md:py-36 bg-background" id="trust">
      <div ref={ref} className="container mx-auto px-6">
        {/* Discreet Client Sectors */}
        <div className={`text-center mb-20 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="text-[11px] font-medium tracking-[0.25em] uppercase text-primary/80">
            Who A.R.I.A is for
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-4">
            Built for the <span className="text-primary">most visible</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12">
            A.R.I.A is designed for individuals and organisations whose reputation matters to their work and their lives.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {sectors.map((sector, i) => (
              <div key={i} className="glass-card p-6 flex flex-col items-center gap-3 text-center">
                <sector.icon className="w-8 h-8 text-primary" />
                <span className="text-sm text-muted-foreground">{sector.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Standing commitments (replaces unverified outcome figures) */}
        <div className={`mb-20 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h3 className="font-display text-2xl font-semibold text-foreground text-center mb-10">Our commitments</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {LAWFUL_COMMITMENTS.map((c) => (
              <div key={c.title} className="glass-card p-6">
                <h4 className="text-foreground font-semibold mb-2">{c.title}</h4>
                <p className="text-sm text-muted-foreground">{c.body}</p>
              </div>
            ))}
          </div>
        </div>


        {/* Methodology */}
        <div className={`transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h3 className="font-display text-2xl font-semibold text-foreground text-center mb-10">How we operate</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {methodology.map((m, i) => (
              <div key={i} className="glass-card p-6">
                <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <m.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="text-foreground font-semibold mb-2">{m.title}</h4>
                <p className="text-sm text-muted-foreground">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
