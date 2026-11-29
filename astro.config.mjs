// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are set by the deploy workflow; the defaults serve local work.
const base = process.env.BASE_PATH ?? '/';
const basePrefix = base.replace(/\/$/, '');

// Puts root-relative image sources and links of a Markdown body under the base path.
// Skips external URLs, anchors, mailto, protocol-relative URLs and paths already under the base.
// Also keeps a code block focusable, so a keyboard user can scroll it sideways.
/** @type {import('satteri').HastPluginDefinition} */
const markdownFixes = {
  name: 'markdown-fixes',
  element: {
    filter: ['img', 'a', 'pre'],
    visit(node, ctx) {
      if (node.tagName === 'pre') return ctx.setProperty(node, 'tabIndex', 0);
      const key = node.tagName === 'img' ? 'src' : 'href';
      const url = node.properties?.[key];
      if (typeof url !== 'string' || !url.startsWith('/') || url.startsWith('//')) return;
      if (url === basePrefix || url.startsWith(basePrefix + '/')) return;
      ctx.setProperty(node, key, basePrefix + url);
    },
  },
};

export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base,
  integrations: [sitemap()],
  markdown: {
    // Code blocks render as plain <pre><code>; the stylesheet colors them from the palette.
    syntaxHighlight: false,
    processor: satteri({ hastPlugins: [markdownFixes] }),
  },
});
