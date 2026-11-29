// The canonical URL of a page: the site's address plus the page's path, which
// already includes the deploy base. Used for the canonical link and for sharing.

export function canonicalUrl(pathname: string, site: URL | undefined): string {
  return new URL(pathname, site).href;
}
