// Crawling stays allowed, also while the site is noindex: a crawler that cannot
// read a page cannot read its noindex tag.

import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`);
