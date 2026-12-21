// Article queries shared by the home page and the articles pages.

import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../site.config';

export type Article = CollectionEntry<'articles'>;

/**
 * Articles, newest first. Articles are in English only until the first one
 * decides the language rule, so the other language has none. A draft or a
 * placeholder is left out of the built site and shown only in local
 * development.
 */
export async function getArticles(lang: Lang): Promise<Article[]> {
  if (lang !== defaultLang) return [];
  const articles = await getCollection('articles', ({ data }) => import.meta.env.DEV || !(data.draft || data.placeholder));
  return articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * The image a shared link to the article shows: its cover. Social platforms
 * do not render SVG, so then the page falls back to the site's image.
 */
export function socialCover(article: Article): { path: string; alt: string } | undefined {
  const { cover, coverAlt } = article.data;
  if (cover.endsWith('.svg')) return undefined;
  return { path: cover, alt: coverAlt };
}

export function articlePath(article: Article): string {
  return `/articles/${article.id}/`;
}

/** A date for a <time> element: `iso` for datetime, `label` to read ("29 Nov 2026", "29 nov 2026"). */
export function dateParts(date: Date, lang: Lang): { iso: string; label: string } {
  const locale = lang === 'es' ? 'es-MX' : 'en-GB';
  return {
    iso: date.toISOString().slice(0, 10),
    label: date.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
  };
}
