import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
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
