import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { ENQUIRY_EMAIL, ENQUIRY_CONTACT_POINT, FOUNDER_PERSON_SCHEMA } from '@/lib/brand';
import { buildEnquiryDraft, ENQUIRY_MECHANISM } from '@/lib/enquiry';
import { faqs } from '@/components/sections/FAQSection';
import EnquiryEmailReady from '@/components/forms/EnquiryEmailReady';

const ROOT = resolve(__dirname, '../..');
const read = (f: string) => readFileSync(resolve(ROOT, f), 'utf8');

function walk(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'test') continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(tsx?|jsx?|html|txt|xml|json|md)$/.test(entry) && !/\.(test|spec)\./.test(entry)) out.push(full);
  }
  return out;
}

const FILES = [
  ...walk(resolve(ROOT, 'src')).filter((f) => !f.includes('integrations/supabase/types')),
  ...walk(resolve(ROOT, 'public')),
  ...walk(resolve(ROOT, 'supabase/functions')),
  resolve(ROOT, 'index.html'),
];

const PUBLIC_FORMS = [
  'src/components/sections/ContactFormSection.tsx',
  'src/components/sections/LeadCaptureSection.tsx',
  'src/components/salesFunnel/ScanRequestForm.tsx',
  'src/components/forms/ConcernSubmissionForm.tsx',
  'src/pages/ContactPage.tsx',
  'src/pages/RequestDataAccessPage.tsx',
  'src/pages/services/LegalShieldIntakePage.tsx',
];

describe('enquiry address', () => {
  it('is simon@ariaops.co.uk', () => {
    expect(ENQUIRY_EMAIL).toBe('simon@ariaops.co.uk');
    expect(ENQUIRY_CONTACT_POINT.email).toBe('simon@ariaops.co.uk');
    expect(FOUNDER_PERSON_SCHEMA.email).toBe('simon@ariaops.co.uk');
  });

  it('addresses every prepared enquiry to simon@ariaops.co.uk with all fields', () => {
    const d = buildEnquiryDraft('Test & subject', [['Name', 'Jane Doe'], ['Email', 'jane@example.org'], ['Empty', ''], ['Details', 'Line one\nLine two']]);
    expect(d.to).toBe('simon@ariaops.co.uk');
    expect(d.href.startsWith('mailto:simon@ariaops.co.uk?subject=Test%20%26%20subject&body=')).toBe(true);
    const body = decodeURIComponent(d.href.split('&body=')[1]);
    expect(body).toBe('Name: Jane Doe\nEmail: jane@example.org\nDetails: Line one\nLine two');
    expect(d.copyText).toContain('To: simon@ariaops.co.uk');
  });

  it('shows the address, an open-email link and a copy fallback, worded as ready to send', () => {
    const d = buildEnquiryDraft('Hello', [['Name', 'Jane']]);
    render(<EnquiryEmailReady draft={d} />);
    expect(screen.getByRole('heading', { name: 'Your email is ready to send' })).toBeInTheDocument();
    expect(screen.getByTestId('enquiry-open-email')).toHaveAttribute('href', d.href);
    expect(screen.getByRole('button', { name: 'Copy details' })).toBeInTheDocument();
    expect(screen.getByTestId('enquiry-details')).toHaveTextContent('To: simon@ariaops.co.uk');
    expect(screen.queryByText(/also saved/i)).toBeNull();
  });

  it('keeps the server email template fixed to simon@ariaops.co.uk', () => {
    expect(read('supabase/functions/_shared/transactional-email-templates/contact-form-notification.tsx')).toMatch(/to: 'simon@ariaops\.co\.uk'/);
  });

  it('has no other ariaops, gmail, founder-site or made-up contact address anywhere', () => {
    const bad: string[] = [];
    const re = /[A-Za-z0-9._%+-]+@(?:[a-z0-9-]+\.)*(?:ariaops\.co\.uk|gmail\.com|simon-lindsay\.com|nnsm\.co\.uk|aria\.com|aria-intelligence\.com)\b/gi;
    for (const f of FILES) {
      for (const m of readFileSync(f, 'utf8').match(re) ?? []) {
        const a = m.toLowerCase();
        // system@aria.com is an internal audit-log actor label, never shown or emailed.
        if (a !== 'simon@ariaops.co.uk' && a !== 'system@aria.com') bad.push(`${f.replace(ROOT, '')}: ${m}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('public forms prepare an email and never claim a send or a receipt', () => {
    expect(ENQUIRY_MECHANISM).toBe('email-app');
    for (const f of PUBLIC_FORMS) {
      const s = read(f);
      expect(s, f).toMatch(/openEnquiryEmail\(/);
      expect(s, f).toContain('EnquiryEmailReady');
      expect(s, f).not.toMatch(/submitted successfully|has been submitted|has been received|Request received|confirmation email has been sent|will be in touch shortly|send-transactional-email/i);
    }
  });

  it('publishes the address in the FAQ, schema, llms.txt and chat script', () => {
    expect(faqs.some((q) => /contact/i.test(q.question) && q.answer.includes('simon@ariaops.co.uk'))).toBe(true);
    const html = read('index.html');
    expect(html).toMatch(/"contactPoint":\s*\{[^}]*"email":\s*"simon@ariaops\.co\.uk"/);
    const llms = read('public/llms.txt');
    expect(llms).toMatch(/## Contact\n[\s\S]*simon@ariaops\.co\.uk/);
    expect(read('supabase/functions/chat/index.ts')).toContain('simon@ariaops.co.uk');
    expect(read('src/components/layout/Footer.tsx')).toContain('ENQUIRY_EMAIL');
    for (const f of ['Terms', 'PrivacyPolicyPage', 'CookiePolicyPage', 'AcceptableUsePolicyPage', 'DisclaimerPage']) {
      expect(read(`src/pages/${f}.tsx`), f).toContain('simon@ariaops.co.uk');
    }
  });
});
