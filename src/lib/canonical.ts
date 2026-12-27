// The canonical URL of a page: the official public address (SITE_URL) plus the
// page's path without the deploy base, so a backup copy under a subpath points
// to the official page. Used for the canonical link, hreflang and sharing.

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Takes a path that includes the deploy base (Astro.url.pathname, resolveHref()). */
export function canonicalUrl(pathname: string, site: URL | undefined): string {
  return new URL(pathname.slice(base.length), site).href;
}
