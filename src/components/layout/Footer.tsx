import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import Logo from '@/components/ui/logo';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from '@/components/ui/accordion';
import { useAccordionResetOnRoute } from '@/hooks/useAccordionResetOnRoute';
import { BRAND_EXPANSION, FOUNDER, ENQUIRY_EMAIL, ENQUIRY_MAILTO } from '@/lib/brand';

interface FooterLink {
  to: string;
  label: string;
}

interface FooterGroup {
  title: string;
  links: FooterLink[];
}

const Footer = () => {
  const { pathname } = useLocation();
  const [openItem, setOpenItem] = useAccordionResetOnRoute();

  const legalPaths = new Set([
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/cookie-policy',
    '/acceptable-use',
  ]);

  const linkClass = (path: string) => {
    const isLegalActive = legalPaths.has(path) && pathname === path;
    return isLegalActive
      ? 'text-primary font-medium'
      : 'text-muted-foreground hover:text-foreground transition-colors';
  };

  const groups: FooterGroup[] = [
    {
      title: 'Services',
      links: [
        { to: '/services/brand-protection', label: 'Brand Protection' },
        { to: '/services/legal-shield', label: 'ARIA Legal Shield' },
        { to: '/services/legal-shield/athletes', label: 'Legal Shield for Sport' },
        { to: '/services/remove-google-reviews', label: 'Remove Google Reviews' },
        { to: '/services/online-impersonation-uk', label: 'Online Impersonation (UK)' },
        { to: '/scan', label: 'Reputation Scan' },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { to: '/ai-reputation-readiness', label: 'AI Reputation Readiness' },
        { to: '/ai-reputation-management', label: 'AI Reputation Management' },
        { to: '/online-reputation-management-uk', label: 'Online Reputation Management UK' },
        { to: '/llm-reputation-management', label: 'LLM Reputation Management' },
        { to: '/ai-search-visibility', label: 'AI Search Visibility' },
        { to: '/generative-engine-optimisation', label: 'Generative Engine Optimisation' },
        { to: '/reputation-threat-score', label: 'Reputation Threat Score' },
        { to: '/legal-defence-compliance', label: 'Legal Defence & Compliance' },
      ],
    },
    {
      title: 'For',
      links: [
        { to: '/founder-reputation-protection', label: 'Founders' },
        { to: '/athlete-reputation-management', label: 'Athletes' },
        { to: '/executive-reputation-protection', label: 'Executives' },
        { to: '/crisis-reputation-management', label: 'Crisis Response' },
        { to: '/suppress-negative-google-results', label: 'Suppress Google Results' },
        { to: '/negative-search-result-suppression', label: 'Negative Search Suppression' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { to: '/resources/ai-reputation-readiness-checklist', label: 'AI Readiness Checklist' },
        { to: '/resources/founder-reputation-risk-report', label: 'Founder Risk Report' },
        { to: '/resources/athlete-reputation-protection-guide', label: 'Athlete Protection Guide' },
        { to: '/resources/llm-visibility-audit-template', label: 'LLM Visibility Audit' },
        { to: '/resources/negative-search-suppression-guide', label: 'Suppression Guide' },
        { to: '/resources/crisis-reputation-response-checklist', label: 'Crisis Checklist' },
        { to: '/resources/ai-search-visibility-glossary', label: 'AI Search Glossary' },
      ],
    },
    {
      title: 'Company',
      links: [
        { to: '/about', label: 'About' },
        { to: '/simon-lindsay', label: 'Simon Lindsay' },
        { to: '/pricing', label: 'Pricing' },
        { to: '/blog', label: 'Blog' },
        { to: '/contact', label: 'Contact' },
        { to: '/cybersecurity-framework', label: 'Security' },
        { to: '/privacy-policy', label: 'Privacy' },
        { to: '/terms', label: 'Terms' },
        { to: '/disclaimer', label: 'Disclaimer' },
        { to: '/cookie-policy', label: 'Cookie Policy' },
        { to: '/acceptable-use', label: 'Acceptable Use' },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-background text-muted-foreground" data-testid="site-footer">
      <div className="container mx-auto px-6 py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 text-left lg:col-span-3">
            <Logo size="xl" tagline={false} />
            <p className="text-sm text-foreground">{BRAND_EXPANSION}</p>
            <div className="text-sm" data-testid="footer-founder">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">Founder</p>
              <Link to={FOUNDER.profilePath} className="font-display text-xl text-foreground hover:underline underline-offset-4">
                {FOUNDER.name}
              </Link>
              <div className="mt-2 flex flex-col gap-1.5">
                <a href={FOUNDER.website} target="_blank" rel="me noopener" className="hover:text-foreground transition-colors">simon-lindsay.com</a>
                <a href={FOUNDER.nnsm} target="_blank" rel="me noopener" className="hover:text-foreground transition-colors">nnsm.co.uk</a>
              </div>
            </div>
            <div className="text-sm" data-testid="footer-enquiries">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">Enquiries</p>
              <a href={ENQUIRY_MAILTO} className="break-all text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary">{ENQUIRY_EMAIL}</a>
            </div>
          </div>
          <Accordion
            key={pathname || 'root'}
            type="single"
            collapsible
            value={openItem}
            onValueChange={setOpenItem}
            className="w-full gap-x-8 gap-y-3 text-left text-sm md:grid md:grid-cols-5 lg:col-span-9"
          >
            {groups.map((group) => (
              <AccordionItem
                key={group.title}
                value={group.title}
                className="border-b border-border md:border-none"
              >
                <AccordionPrimitive.Header asChild>
                  <h2 className="flex font-sans">
                    <AccordionPrimitive.Trigger className="flex flex-1 items-center justify-between py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-foreground transition-all md:py-3 [&[data-state=open]>svg]:rotate-180">
                      {group.title}
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" aria-hidden />
                    </AccordionPrimitive.Trigger>
                  </h2>
                </AccordionPrimitive.Header>
                <AccordionContent className="pb-4 pt-0">
                  <div className="flex flex-col gap-2.5">
                    {group.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={linkClass(link.to)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-left">
          <p className="max-w-3xl text-xs leading-relaxed">
            Lawful methods only. No guarantee of removal or suppression. We do not hack accounts, access private messages or impersonate anyone. Legal content is general information only and is not legal advice.
          </p>
          <p className="mt-4 text-xs">&copy; {new Date().getFullYear()} A.R.I.A™ {BRAND_EXPANSION}. Founded by {FOUNDER.name}.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
