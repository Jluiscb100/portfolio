// Click events for Umami, as the data attributes its tracker reads
// (docs.umami.is/docs/track-events). Spread the result on the link. Every event
// name lives here. Without the tracker (no website id) the attributes are inert.

import { analytics, site } from '../site.config';

type EventName = 'open-app' | 'open-repo' | 'download-cv' | 'language-switch' | 'go-to-contact';

export function track(event: EventName, data: Record<string, string> = {}) {
  const attributes = Object.entries(data).map(([key, value]) => [`data-umami-event-${key}`, value]);
  return { 'data-umami-event': event, ...Object.fromEntries(attributes) };
}

/** The event of a link known only by its href (no language, no base): the CV file or the Contact page. */
export function trackHref(href: string) {
  if (href === site.cv.path) return track('download-cv');
  if (href === '/contact/') return track('go-to-contact');
  return {};
}

/**
 * Whether the tracker is printed: the website id is set and the build has the
 * host of SITE_URL. The footer's privacy line follows the same condition.
 */
export function analyticsOn(site: URL): boolean {
  return analytics.umamiWebsiteId !== '' && site.hostname !== 'localhost';
}
