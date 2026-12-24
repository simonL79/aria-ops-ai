import DOMPurify from 'dompurify';
import { BRAND_EXPANSION } from '@/lib/brand';

/** Replaces em dashes in stored copy with a comma, per the site's copy style. */
const DASH = String.fromCharCode(8212);
const DASH_PATTERN = new RegExp(`\\s*(?:${DASH}|&${'mdash'};|&#8212;|&#x2014;)\\s*`, 'gi');

/** Stored articles sometimes expand the name wrongly; the only expansion is the canonical one. */
const WRONG_EXPANSION = new RegExp(`\\b(?:AI|Adaptive)\\s+Reputation\\s+Intelligence\\s+${'Agent'}\\b`, 'g');

export const tidyCopy = (text: string): string =>
  (text || '').replace(DASH_PATTERN, ', ').replace(WRONG_EXPANSION, BRAND_EXPANSION);

/** Trims a description to a search-friendly length at a word boundary. */
export const clampDescription = (text: string, max = 160): string => {
  const clean = tidyCopy(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 80)).replace(/[,;:.\s]+$/, '')}.`;
};

/**
 * Sanitises stored article HTML and applies page-level hygiene:
 * one H1 per page (article H1s become H2), lazy-loaded images with alt text.
 */
export function prepareArticleHtml(html: string, title: string): string {
  const clean = DOMPurify.sanitize(tidyCopy(html));
  if (typeof document === 'undefined') return clean;
  const tpl = document.createElement('template');
  tpl.innerHTML = clean;
  tpl.content.querySelectorAll('h1').forEach((h1) => {
    const h2 = document.createElement('h2');
    h2.innerHTML = h1.innerHTML;
    h1.replaceWith(h2);
  });
  tpl.content.querySelectorAll('img').forEach((img) => {
    if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
    img.setAttribute('decoding', 'async');
    if (!(img.getAttribute('alt') || '').trim()) img.setAttribute('alt', `Illustration for ${title}`);
  });
  return tpl.innerHTML;
}
