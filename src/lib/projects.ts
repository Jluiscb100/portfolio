// Project queries shared by the home page and the projects pages.

import { getCollection, type CollectionEntry } from 'astro:content';
import { PLACEHOLDER_IMAGES } from '../site.config';

export type Project = CollectionEntry<'projects'>;

/** Published projects in manual order; projects without `order` go last. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity));
}

export function projectPath(project: Project): string {
  return `/projects/${project.id}/`;
}

/** The cover to show: a real screenshot only, never a stand-in image. The schema requires coverAlt with a cover. */
export function coverOf(project: Project): { src: string; alt: string } | undefined {
  const { cover, coverAlt } = project.data;
  if (!cover || cover.startsWith(PLACEHOLDER_IMAGES)) return undefined;
  return { src: cover, alt: coverAlt! };
}
