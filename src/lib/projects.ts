// Project queries shared by the home page and the projects pages.

import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** Published projects in manual order; projects without `order` go last. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity));
}

export function projectPath(project: Project): string {
  return `/projects/${project.id}/`;
}

// Stand-in images live here (docs/CONTRACTS.md); a card or a header never shows one.
const PLACEHOLDER_IMAGES = '/images/placeholders/';

/** The cover to show: a real screenshot only. The schema requires coverAlt with a cover. */
export function coverOf(project: Project): { src: string; alt: string } | undefined {
  const { cover, coverAlt } = project.data;
  if (!cover || cover.startsWith(PLACEHOLDER_IMAGES)) return undefined;
  return { src: cover, alt: coverAlt! };
}
