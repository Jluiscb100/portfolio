// The `_headers` file of Cloudflare (astro.config.mjs adds the route): the headers of
// the CV. A PDF cannot carry the noindex tag of the pages, so it gets it here, and the
// name it is saved with when a reader opens it in the browser first.

import type { APIRoute } from 'astro';
import { NOINDEX } from 'astro:env/server';
import { site } from '../site.config';

const lines = [
  site.cv.path,
  `  Content-Disposition: inline; filename="${site.cv.saveAs}"`,
  ...(NOINDEX ? ['  X-Robots-Tag: noindex'] : []),
];

export const GET: APIRoute = () => new Response(lines.join('\n') + '\n');
