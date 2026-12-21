// The one place that turns an href of the copy into the href to render. An
// href is a root-relative path with no language and no base, a full URL or a
// mailto.

import { defaultLang, type Lang } from '../site.config';
import { withBase } from './withBase';

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/**
 * A page ("/about/", it ends in a slash) goes under its language and the base;
 * a file ("/cv/cv.pdf") only under the base; anything else stays as it is.
 */
export function resolveHref(href: string, lang: Lang): string {
  if (!href.startsWith('/')) return href;
  const isPage = href.endsWith('/');
  return withBase(isPage && lang !== defaultLang ? `/${lang}${href}` : href);
}
