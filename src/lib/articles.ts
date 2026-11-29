// Article queries shared by the home page and the articles pages.

import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

/**
 * Articles, newest first. A draft is left out of the built site and shown
 * only in local development (docs/CONTRACTS.md).
 */
export async function getArticles(): Promise<Article[]> {
  const articles = await getCollection('articles', ({ data }) => import.meta.env.DEV || !data.draft);
  return articles.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * The newest real articles, for the home page. The sample article
 * (`placeholder: true`) is listed only on the Articles page: lorem ipsum
 * stays off the home.
 */
export async function getLatestArticles(limit: number): Promise<Article[]> {
  const articles = await getArticles();
  return articles.filter((article) => !article.data.placeholder).slice(0, limit);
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
