import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PRICE_LADDER, BILLING_TERMS, PLAN_COMPARISON, LEGAL_SHIELD_SCOPE, LEGAL_SHIELD_STATEMENT, LEGAL_SHIELD_LIMITS, LEGAL_SHIELD_FAIR_USE } from '@/lib/brand';
import { faqs } from '@/components/sections/FAQSection';

const read = (f: string) => readFileSync(f, 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : [],
  );
const ALLOWED = PRICE_LADDER.map((p) => `£${p.monthlyGbp}`);

describe('public price ladder', () => {
  it('states VAT inclusion, automatic renewal, the 90-day initial period and subsequent 30-day notice consistently', () => {
    for (const text of [BILLING_TERMS, JSON.stringify(faqs), read('public/llms.txt'), read('supabase/functions/chat/index.ts')]) {
      expect(text).toContain('VAT-inclusive');
      expect(text).toContain('monthly with automatic renewal');
      expect(text).toMatch(/initial engagement period is 90 days/);
      expect(text).toMatch(/After the initial 90 days, .*cancel with 30 days’ notice/);
      expect(text).not.toMatch(/await(?:ing)? confirmation|reasonable notice|\[notice period\]/);
    }
  });

  it('is £29, £97 and £397 per month', () => {
    expect(PRICE_LADDER.map((p) => p.monthlyGbp)).toEqual([29, 97, 397]);
  });

  it('shows no other price figure in pages, components, llms.txt or the chat script', () => {
    const files = [
      ...walk('src/pages'),
      ...walk('src/components'),
      'public/llms.txt',
      'index.html',
      'supabase/functions/chat/index.ts',
    ];
    const stray: string[] = [];
    for (const f of files) {
      // "£10M revenue" on the brand protection page describes company size, not a price.
      for (const m of read(f).match(/£\s?\d+(?:,\d{3})*(?!\d|M\b)/g) ?? []) if (!ALLOWED.includes(m.replace(/\s/g, ''))) stray.push(`${f}: ${m}`);
    }
    expect(stray).toEqual([]);
  });

  it('charges the same amounts at checkout with matching plan names', () => {
    const checkout = read('supabase/functions/create-checkout/index.ts');
    const portal = read('src/pages/portal/PortalUpgrade.tsx');
    const pricing = read('src/components/sections/PricingSection.tsx');
    for (const p of PRICE_LADDER) {
      expect(checkout).toMatch(new RegExp(`"${p.id}": \\{\\s*name: "A\\.R\\.I\\.A™ ${p.name}",[^}]*amount: ${p.monthlyGbp * 100},\\s*interval: "month"`));
      expect(portal).toContain('PRICE_LADDER.map');
      expect(pricing).toContain('PRICE_LADDER.map');
    }
  });

  it('states the full ladder in the home FAQ, llms.txt and the chat script', () => {
    for (const text of [JSON.stringify(faqs), read('public/llms.txt'), read('supabase/functions/chat/index.ts')]) {
      for (const p of PRICE_LADDER) expect(text).toMatch(new RegExp(`${p.name}[^.]{0,20}£${p.monthlyGbp}\\b`));
      expect(text).toMatch(/quoted on application/i);
    }
  });
});

describe('ARIA Legal Shield', () => {
  const page = read('src/pages/services/LegalShieldPage.tsx');
  const publicFiles = [...walk('src/pages'), ...walk('src/components')].filter((f) => !/[\\/]admin[\\/]/.test(f));

  it('is defined as six things only', () => {
    expect(LEGAL_SHIELD_SCOPE.map((x) => x.title)).toEqual([
      'General legal information',
      'Evidence organisation',
      'Chronology',
      'Document checklists',
      'Draft letters for solicitor review',
      'Solicitor referral and hand-off',
    ]);
  });

  it('says it is not a law firm, not legal advice, guarantees nothing and leaves regulated work to a solicitor under a separate engagement', () => {
    expect(LEGAL_SHIELD_STATEMENT).toMatch(/not a law firm/);
    expect(LEGAL_SHIELD_STATEMENT).toMatch(/does not give legal advice/);
    expect(LEGAL_SHIELD_STATEMENT).toMatch(/only by a qualified solicitor under a separate engagement/);
    expect(LEGAL_SHIELD_STATEMENT).toMatch(/No removal or other outcome is guaranteed/);
    expect(page).toContain('LEGAL_SHIELD_STATEMENT');
  });

  it('has no separate price, no membership and no unlimited claims', () => {
    expect(page).not.toMatch(/£\s?\d/); // prices come only from PRICE_LADDER
    expect(page).not.toMatch(/unlimited|membership|always-on|continuous legal/i);
    for (const text of [read('public/llms.txt'), read('supabase/functions/chat/index.ts').replace('Never offer unlimited guidance or drafting', '')]) expect(text).not.toMatch(/unlimited/i);
  });

  it('gives Monitor no case pack, Protect evidence preparation and Defend case preparation with priority solicitor hand-off, with no invented limit', () => {
    const [monitor, protect, defend] = PRICE_LADDER.map((p) => p.legalShield);
    expect(monitor).toBe('No Legal Shield case pack');
    expect(protect).toBe('Legal Shield evidence preparation, allowance quoted on application');
    expect(defend).toBe('Legal Shield case preparation and priority solicitor hand-off, allowance quoted on application');
    expect(PLAN_COMPARISON.some((row) => row.label === 'Legal Shield')).toBe(true);
    const unapproved = /up to \d+|\d+ (?:evidence )?packs?\b|\d+ open matters|do not carry over/i;
    for (const text of [JSON.stringify(faqs), JSON.stringify(PRICE_LADDER), JSON.stringify(PLAN_COMPARISON), LEGAL_SHIELD_LIMITS.join(' '), LEGAL_SHIELD_FAIR_USE, read('public/llms.txt'), read('supabase/functions/chat/index.ts'), read('supabase/functions/create-checkout/index.ts')]) {
      expect(text).not.toMatch(unapproved);
    }
    for (const text of [JSON.stringify(faqs), read('public/llms.txt'), read('supabase/functions/chat/index.ts')]) {
      expect(text).toMatch(/No Legal Shield case pack|no Legal Shield case pack|does not include a Legal Shield case pack/);
      expect(text).toMatch(/allowances? (?:is|are) quoted on application|allowance quoted on application/i);
    }
  });

  it('does not say A.R.I.A files, sends or handles legal requests itself, and shows the allowance at checkout and in the portal', () => {
    const bad: string[] = [];
    for (const f of publicFiles) if (/We file these requests|Legal Ops (?:desk filing|takes over|team handles)|Action Fraud filing/i.test(read(f))) bad.push(f);
    expect(bad).toEqual([]);
    const checkout = read('supabase/functions/create-checkout/index.ts');
    for (const p of PRICE_LADDER) expect(checkout).toContain(p.legalShield);
    expect(read('src/pages/portal/PortalUpgrade.tsx')).toContain('plan.legalShield');
  });

  it('never tells anyone they can cancel at any time or that there is no lock-in', () => {
    const bad: string[] = [];
    for (const f of publicFiles) if (/cancel (?:at )?any ?time|no lock-?in|no minimum term|no contract/i.test(read(f))) bad.push(f);
    expect(bad).toEqual([]);
    expect(read('public/llms.txt')).not.toMatch(/cancel (?:at )?any ?time|no lock-?in/i);
  });

  it('serves /pricing as a real page linked from the header and footer', () => {
    expect(read('src/App.tsx')).toContain('<Route path="/pricing" element={<PricingPage />} />');
    expect(read('src/components/layout/PublicLayout.tsx')).toContain("to: '/pricing'");
    expect(read('src/components/layout/Footer.tsx')).toContain("to: '/pricing'");
    expect(read('public/sitemap.xml')).toContain('https://www.ariaops.co.uk/pricing<');
  });
});
