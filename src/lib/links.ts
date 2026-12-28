// The one place that turns an href of the copy into the href to render. An
// href is a root-relative path with no language and no base, a full URL or a
// mailto.

import { defaultLang, site, type Lang } from '../site.config';
import { withBase } from './withBase';

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/**
 * A page ("/about/", it ends in a slash) goes under its language and the base;
 * a file ("/images/a.png") only under the base; anything else stays as it is.
 * The CV is only on the official site: a backup copy under a subpath links there.
 */
export function resolveHref(href: string, lang: Lang): string {
  if (!href.startsWith('/')) return href;
  if (href === site.cv.path && import.meta.env.BASE_URL !== '/') return new URL(href, import.meta.env.SITE).href;
  const isPage = href.endsWith('/');
  return withBase(isPage && lang !== defaultLang ? `/${lang}${href}` : href);
}
