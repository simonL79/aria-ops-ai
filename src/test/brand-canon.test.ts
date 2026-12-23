import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { BRAND_EXPANSION, FOUNDER_SAME_AS } from '@/lib/brand';
import { faqs } from '@/components/sections/FAQSection';

const BANNED = [/Adaptive Reputation Intelligence/i, /AI Reputation Intelligence Agent/, /Reputation Intelligence (&|and) Analysis/i];

describe('A.R.I.A canonical naming and founder identity', () => {
  it('expands A.R.I.A as Artificial Reputation Intelligence Agent', () => {
    expect(BRAND_EXPANSION).toBe('Artificial Reputation Intelligence Agent');
  });

  it('keeps old expansions out of index.html, llms.txt and the home FAQ', () => {
    const texts = [readFileSync('index.html', 'utf8'), readFileSync('public/llms.txt', 'utf8'), JSON.stringify(faqs)];
    for (const t of texts) for (const b of BANNED) expect(t).not.toMatch(b);
  });

  it('links the founder to simon-lindsay.com and nnsm.co.uk in code and static schema', () => {
    expect(FOUNDER_SAME_AS).toEqual(['https://simon-lindsay.com', 'https://nnsm.co.uk']);
    const html = readFileSync('index.html', 'utf8');
    for (const url of FOUNDER_SAME_AS) expect(html).toContain(url);
  });

  it('states there is no guarantee of removal in the home FAQ', () => {
    expect(JSON.stringify(faqs)).toMatch(/guarantee removal/i);
  });
});

describe('sitewide copy rules', () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : /\.(tsx?|css)$/.test(e.name) ? [join(dir, e.name)] : [],
    );
  const files = walk('src').filter((f) => !f.includes('integrations/supabase/types') && !f.endsWith('brand-canon.test.ts'));
  const offenders = (re: RegExp, only?: (f: string) => boolean) =>
    files.filter((f) => (!only || only(f)) && re.test(readFileSync(f, 'utf8')));
  const isPublicCopy = (f: string) =>
    (f.startsWith('src/pages') && !/src\/pages\/(admin|dashboard|portal)\//.test(f)) ||
    /^src\/components\/(sections|landing|layout|home|services|widgets)\//.test(f);

  it('has no em dashes anywhere in the site source', () => {
    expect(offenders(/—|&mdash;|\\u2014/)).toEqual([]);
  });

  it('keeps old expansions out of every source file', () => {
    for (const b of BANNED) expect(offenders(b)).toEqual([]);
  });

  it('makes no 24/7, dark web, certification badge or takedown claims in public copy', () => {
    expect(offenders(/24\/7|dark[- ]?web|SOC ?(II|2)\b|take[- ]?down/i, isPublicCopy)).toEqual([]);
  });

  it('makes no fixed response-time promises on the pages that used to carry them', () => {
    expect(offenders(/within 48 hours|within one hour|within 6 hours|inside 6 hours|within 24 hours/i, (f) => isPublicCopy(f) && !f.endsWith('RemoveGoogleReviewsPage.tsx'))).toEqual([]); // that page quotes a statutory 48-hour period
  });
});
