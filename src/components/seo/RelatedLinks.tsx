import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface RelatedLink {
  to: string;
  label: string;
  description: string;
}

/** Core pages that most visitors need next. Descriptions state only confirmed facts. */
export const CORE_LINKS: Record<string, RelatedLink> = {
  pricing: { to: '/pricing', label: 'Pricing', description: 'Monitor £29, Protect £97 and Defend £397 per month.' },
  howItWorks: { to: '/how-it-works', label: 'How it works', description: 'From concern to evidence, owner and next step.' },
  legalShield: { to: '/services/legal-shield', label: 'Legal Shield', description: 'General information and evidence preparation before a solicitor.' },
  legalShieldSport: { to: '/services/legal-shield/athletes', label: 'Legal Shield for sport', description: 'For athletes, fighters, creators and executives.' },
  founder: { to: '/simon-lindsay', label: 'Simon Lindsay', description: 'Founder of A.R.I.A™.' },
  contact: { to: '/contact', label: 'Contact', description: 'Speak to A.R.I.A™ in confidence.' },
  about: { to: '/about', label: 'About A.R.I.A™', description: 'The Artificial Reputation Intelligence Agent.' },
  scan: { to: '/scan', label: 'Reputation scan', description: 'Report a concern and request an initial view.' },
  aiReadiness: { to: '/ai-reputation-readiness', label: 'AI reputation readiness', description: 'How search engines and AI assistants describe you.' },
  privacy: { to: '/privacy-policy', label: 'Privacy policy', description: 'How personal data is handled.' },
};

interface RelatedLinksProps {
  heading?: string;
  links: RelatedLink[];
  className?: string;
}

/** A quiet strip of internal links between related public pages. */
const RelatedLinks = ({ heading = 'Related pages', links, className = '' }: RelatedLinksProps) => (
  <nav aria-label={heading} className={`container mx-auto px-6 pb-16 ${className}`}>
    <div className="mx-auto max-w-4xl border-t border-border pt-10">
      <h2 className="text-2xl text-foreground">{heading}</h2>
      <ul className="mt-6 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.to} className="bg-card">
            <Link to={link.to} className="group flex h-full items-start justify-between gap-4 p-5 transition-colors hover:bg-primary/5">
              <span>
                <span className="block text-sm font-medium text-foreground">{link.label}</span>
                <span className="mt-1 block text-sm text-muted-foreground">{link.description}</span>
              </span>
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </nav>
);

export default RelatedLinks;
