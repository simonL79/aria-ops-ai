# Project rules

- Public pages render inside `src/components/layout/PublicLayout.tsx` (shared header, footer, skip link and the `public-site` class that gives h1/h2 the editorial serif). Why: one header and footer everywhere, so no page drifts back to an older look.
- Public components use semantic colour tokens from `src/index.css` only; no Tailwind palette classes or hex values. Why: the Tailwind `slate` scale is replaced by a single brand token, and palette changes must apply site-wide.
