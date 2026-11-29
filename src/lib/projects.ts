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
