// Article queries shared by the home page and the articles pages.

import { getCollection, type CollectionEntry } from 'astro:content';
import { PLACEHOLDER_IMAGES } from '../site.config';

export type Article = CollectionEntry<'articles'>;

/**
 * Articles, newest first. A draft is left out of the built site and shown
 * only in local development (docs/CONTRACTS.md).
 */
export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  return articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** The newest articles, for the home page. The sample article counts while it exists. */
export async function getLatestArticles(limit: number): Promise<Article[]> {
  const articles = await getArticles();
  return articles.slice(0, limit);
}

/**
 * The image a shared link to the article shows: its cover. Social platforms
 * do not render SVG, and a stand-in image is not the article's own, so those
 * two cases return nothing and the page falls back to the site's image.
 */
export function socialCover(article: Article): { path: string; alt: string } | undefined {
  const { cover, coverAlt } = article.data;
  if (cover.startsWith(PLACEHOLDER_IMAGES) || cover.endsWith('.svg')) return undefined;
  return { path: cover, alt: coverAlt };
}

export function articlePath(article: Article): string {
  return `/articles/${article.id}/`;
}

/** A date for a <time> element: `iso` for datetime, `label` to read ("29 Nov 2026"). */
export function dateParts(date: Date): { iso: string; label: string } {
  return {
    iso: date.toISOString().slice(0, 10),
    label: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
  };
}
