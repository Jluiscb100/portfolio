// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { common as en } from './src/copy/en/common.ts';
import { common as es } from './src/copy/es/common.ts';

// SITE_URL and BASE_PATH are set by the deploy workflow; the defaults serve local work.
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

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base,
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } })],
  markdown: {
    // Code blocks render as plain <pre><code>; the stylesheet colors them from the palette.
    syntaxHighlight: false,
    processor: satteri(markdownOptions),
  },
});
