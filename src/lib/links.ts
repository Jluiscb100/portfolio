// Links in site.config.ts are a root-relative path or a full URL.

import { withBase } from './withBase';

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** The href to render: full URLs as they are, internal paths under the base. */
export function resolveHref(href: string): string {
  return isExternal(href) ? href : withBase(href);
}
