// @ts-check
import { rm } from 'node:fs/promises';
import { defineConfig, envField } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { common as en } from './src/copy/en/common.ts';
import { common as es } from './src/copy/es/common.ts';

// SITE_URL is the official public address, the same in every build: canonical,
// sharing and sitemap URLs use it. BASE_PATH is where this copy is served and
// affects its links and assets, and whether it gets a sitemap (below). The
// defaults serve local work.
const base = process.env.BASE_PATH ?? '/';
const basePrefix = base.replace(/\/$/, '');

// The Spanish text of a project lives in its own folder (docs/CONTRACTS.md).
/** @param {URL | undefined} file */
const isSpanish = (file) => file?.pathname.includes('/projects-es/') ?? false;

// Fixes for a Markdown body:
// - root-relative image sources and links get the base path in front (content never writes the base),
//   and a link to a page (it ends in a slash) in a Spanish file also gets /es;
// - a code block is focusable, so a keyboard user can scroll it sideways;
// - a table sits in a focusable, named region that does the scrolling, so the table keeps its role.
/** @type {import('@astrojs/markdown-satteri').SatteriProcessorOptions} */
const markdownOptions = {
  hastPlugins: [
    {
      name: 'markdown-fixes',
      element: {
        filter: ['img', 'a', 'pre', 'table'],
        visit(node, ctx) {
          if (node.tagName === 'pre') return ctx.setProperty(node, 'tabIndex', 0);
          if (node.tagName === 'table') {
            return ctx.wrapNode(node, {
              type: 'element',
              tagName: 'div',
              properties: { className: ['table-scroll'], role: 'region', ariaLabel: (isSpanish(ctx.fileURL) ? es : en).tableLabel, tabIndex: 0 },
              children: [],
            });
          }
          const key = node.tagName === 'img' ? 'src' : 'href';
          const url = node.properties?.[key];
          if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return;
          const lang = isSpanish(ctx.fileURL) && url.endsWith('/') ? '/es' : '';
          ctx.setProperty(node, key, basePrefix + lang + url);
        },
      },
    },
  ],
};

// Cloudflare reads its response headers from a `_headers` file. Astro skips pages whose
// name starts with an underscore, so the route is added here.
/** @type {import('astro').AstroIntegration} */
const cloudflareHeaders = {
  name: 'cloudflare-headers',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => injectRoute({ pattern: '/_headers', entrypoint: './src/lib/headers.ts' }),
  },
};

// A backup copy under a subpath leaves the CV out: its host cannot send the noindex header,
// so its links go to the official site (src/lib/links.ts).
/** @type {import('astro').AstroIntegration} */
const backupWithoutCv = {
  name: 'backup-without-cv',
  hooks: {
    'astro:build:done': ({ dir }) => rm(new URL('cv/', dir), { recursive: true }),
  },
};

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base,
  // A backup copy under a subpath gets no sitemap, which would list the wrong addresses,
  // and no `_headers`, which GitHub Pages does not read.
  integrations: base === '/' ? [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } }), cloudflareHeaders] : [backupWithoutCv],
  // Every page carries noindex unless the build says NOINDEX=false.
  env: {
    schema: {
      NOINDEX: envField.boolean({ context: 'server', access: 'public', default: true }),
    },
  },
  markdown: {
    // Code blocks render as plain <pre><code>; the stylesheet colors them from the palette.
    syntaxHighlight: false,
    processor: satteri(markdownOptions),
  },
});
