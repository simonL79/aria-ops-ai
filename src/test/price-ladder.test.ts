import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { PRICE_LADDER, BILLING_TERMS } from '@/lib/brand';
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
