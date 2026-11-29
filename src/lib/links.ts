// Links in site.config.ts and src/copy/ are a root-relative path, a full URL or a mailto.

import { withBase } from './withBase';

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** The href to render: internal paths under the base, anything else as it is. */
export function resolveHref(href: string): string {
  return href.startsWith('/') ? withBase(href) : href;
}
