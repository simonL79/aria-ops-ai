import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import SEO from '@/components/seo/SEO';
import { clampDescription, prepareArticleHtml, tidyCopy } from '@/lib/blogHtml';

const read = (p: string) => readFileSync(resolve(process.cwd(), p), 'utf8');
const SITE = 'https://www.ariaops.co.uk';
const DASH = String.fromCharCode(8212);

const appRoutes = () => {
  const src = read('src/App.tsx') + read('src/nav-items.tsx');
  const paths = new Set<string>();
  for (const m of src.matchAll(/(?:path=|to:\s*)["']([^"']+)["']/g)) paths.add(m[1]);
  return paths;
};

describe('SEO head component', () => {
  it('emits a canonical and og:url on the site address, plus share tags', async () => {
    render(
      <HelmetProvider>
        <SEO title="Pricing test" description="A description." path="/pricing" />
      </HelmetProvider>,
    );
    await waitFor(() => expect(document.querySelector('link[rel="canonical"]')).not.toBeNull());
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(`${SITE}/pricing`);
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(`${SITE}/pricing`);
    expect(document.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe('summary_large_image');
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(`${SITE}/og/aria-share.png`);
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('index, follow');
  });
});

describe('crawl files match real routes', () => {
  const routes = appRoutes();

  it('lists only real routes in sitemap.xml, on the site address', () => {
    const locs = [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs.length).toBeGreaterThan(50);
    expect(new Set(locs).size).toBe(locs.length);
    for (const loc of locs) {
      expect(loc.startsWith(`${SITE}/`)).toBe(true);
      const path = loc.slice(SITE.length) || '/';
      expect(routes.has(path), `sitemap path ${path} has no route`).toBe(true);
    }
  });

  it('links only real routes from llms.txt', () => {
    const links = [...read('public/llms.txt').matchAll(/\]\((\/[^)#]*)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(30);
    for (const path of links) expect(routes.has(path), `llms.txt path ${path} has no route`).toBe(true);
  });

  it('points robots.txt at the sitemap on the site address', () => {
    expect(read('public/robots.txt')).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });
});

describe('static head and schema', () => {
  const html = read('index.html');

  it('keeps the default description within search length and free of em dashes', () => {
    const description = html.match(/<meta name="description"[^>]*content="([^"]+)"/)?.[1] ?? '';
    expect(description.length).toBeGreaterThan(70);
    expect(description.length).toBeLessThanOrEqual(160);
    expect(html).not.toContain(DASH);
    expect(read('public/llms.txt')).not.toContain(DASH);
  });

  it('carries no unverified profiles, legal name or old logo in the organisation schema', () => {
    expect(html).not.toMatch(/linkedin\.com\/company|medium\.com\/@/);
    expect(html).not.toContain('legalName');
    expect(html).not.toContain('37370275-bf62-4eab-b0e3-e184ce3fa142');
    expect(html).toContain('"email": "simon@ariaops.co.uk"');
  });
});

describe('stored article hygiene', () => {
  it('replaces em dashes with commas', () => {
    expect(tidyCopy(`Reputation ${DASH} your asset`)).toBe('Reputation, your asset');
  });

  it('corrects a wrong expansion of the name in stored articles', () => {
    expect(tidyCopy(['AI', 'Reputation', 'Intelligence', 'Agent'].join(' '))).toBe('Artificial Reputation Intelligence Agent');
  });

  it('keeps descriptions to 160 characters', () => {
    expect(clampDescription('word '.repeat(80)).length).toBeLessThanOrEqual(160);
  });

  it('keeps one H1 per page and gives article images alt text and lazy loading', () => {
    const out = prepareArticleHtml('<h1>Second title</h1><img src="https://example.com/a.jpg">', 'My article');
    expect(out).not.toContain('<h1');
    expect(out).toContain('<h2>Second title</h2>');
    expect(out).toContain('loading="lazy"');
    expect(out).toContain('alt="Illustration for My article"');
  });
});
