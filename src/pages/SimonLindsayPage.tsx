
import React from 'react';
import PublicLayout from '@/components/layout/PublicLayout';
import SEO from '@/components/seo/SEO';
import { Link } from 'react-router-dom';
import { FOUNDER } from '@/lib/brand';

const SimonLindsayPage = () => {
  return (
    <PublicLayout>
      <SEO
        title="Simon Lindsay: Founder, A.R.I.A™ Reputation Intelligence"
        description="Simon Lindsay is the founder of A.R.I.A™. Background in reputation intelligence, commercial strategy, and crisis defence for high-profile clients."
        path="/simon-lindsay"
      />
      <div className="min-h-screen bg-background text-foreground py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-8">Simon Lindsay</h1>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Founder & CEO of A.R.I.A™
            </p>
            
            <div className="space-y-8">
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-primary mb-6">About Simon</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Simon Lindsay is the founder of A.R.I.A™ (Artificial Reputation Intelligence Agent), an advanced reputation intelligence platform designed to monitor, analyse, and protect digital reputation in an increasingly AI-driven information environment.
                  </p>
                  <p>
                    With experience spanning combat sports, celebrity management, commercial partnerships, and digital strategy, Simon has developed an international network across sport, media, and business. His work focuses on identifying emerging reputational risks, protecting public profiles, and structuring strategic opportunities that strengthen both personal and organisational brands.
                  </p>
                  <p>
                    Through A.R.I.A™, Simon combines artificial intelligence with real-world experience operating in high-profile environments. The platform enables clients to monitor their digital footprint, anticipate narrative risks, and maintain greater control over how they are represented across search, media, and social platforms.
                  </p>
                  <p>
                    Alongside his work in reputation intelligence, Simon remains active across boxing, BKFC, and the wider sports and entertainment industry, where he structures brand partnerships and commercial opportunities for athletes, creators, and public figures.
                  </p>
                  <p className="italic text-foreground mt-4">
                    "Protect reputation. Control narrative. Unlock strategic opportunity."
                  </p>
                </div>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-primary mb-6">Expertise</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-foreground">Reputation Intelligence</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• AI-Powered Reputation Monitoring</li>
                      <li>• Digital Footprint Analysis</li>
                      <li>• Narrative Risk Anticipation</li>
                      <li>• Strategic Response & Crisis Management</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-foreground">Commercial Strategy</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Brand Partnerships & Sponsorship</li>
                      <li>• Celebrity & Talent Management</li>
                      <li>• Combat Sports (Boxing, BKFC)</li>
                      <li>• Sports & Entertainment Industry</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-primary mb-6">Explore Simon's work</h2>
                <p className="text-muted-foreground mb-6">For sport, talent and industry professionals, <Link to="/services/legal-shield/athletes" className="text-primary underline">athlete reputation Legal Shield</Link> brings evidence preparation and consent-based team hand-off alongside Simon’s commercial positioning. Explore <a href={FOUNDER.nnsm} target="_blank" rel="noopener noreferrer" className="text-primary underline">NNSM</a> and <a href={FOUNDER.website} target="_blank" rel="noopener noreferrer" className="text-primary underline">Simon’s website</a>. Legal advice is provided only by a qualified solicitor under a separate engagement.</p>
                <ul className="grid sm:grid-cols-2 gap-3 text-primary">
                  <li><a href="/simon-lindsay/ai" className="hover:underline">→ Simon Lindsay & AI</a></li>
                  <li><a href="/simon-lindsay/aria" className="hover:underline">→ Simon Lindsay & A.R.I.A™</a></li>
                  <li><a href="/simon-lindsay/reputation-intelligence" className="hover:underline">→ Reputation Intelligence</a></li>
                  <li><a href="/simon-lindsay/commercial-strategist" className="hover:underline">→ Commercial Strategist</a></li>
                  <li><a href="/simon-lindsay/entrepreneur" className="hover:underline">→ Entrepreneur</a></li>
                  <li><a href="/simon-lindsay/boxing" className="hover:underline">→ Boxing & BKFC</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

export default SimonLindsayPage;
