// The one place that adds the deploy base to internal links and public/ assets.
// Takes a root-relative path ("/projects/") and returns it under BASE_URL
// ("/projects/" locally, "/portfolio/projects/" on GitHub Pages).

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  return `${base}/${path.replace(/^\//, '')}`;
}
