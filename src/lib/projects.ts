// Project queries shared by the home page and the projects pages. A project is
// the English file with, on a Spanish page, the text of the Spanish one. The
// rules that need both files or the site configuration are checked here, so
// breaking one fails the build (docs/CONTRACTS.md).

import { getCollection, type CollectionEntry } from 'astro:content';
import { getCopy, type LinkField } from '../copy';
import { defaultLang, featuredProject, languages, PLACEHOLDER_LINK, projectOrder, site, type Lang } from '../site.config';

type English = CollectionEntry<'projects'>;
type Spanish = CollectionEntry<'projectsEs'>;

export type Project = {
  id: string;
  /** The fields of the English file, with every text in the language of the page. */
  data: English['data'];
  /** The write-up as HTML. */
  html: string;
  /** Full URLs of the links that exist. A stand-in link is left out. */
  links: Partial<Record<LinkField, string>>;
};

/** Published projects, in the order of `projectOrder`. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const english = await getCollection('projects', ({ data }) => !data.draft);
  const spanish = await getCollection('projectsEs');
  checkOrder(english);
  checkDomainLabels(english);

  return projectOrder.map((id) => {
    const en = english.find((project) => project.id === id)!;
    const es = spanish.find((project) => project.id === id);
    checkSpanish(en, es);
    return {
      id,
      data: lang === defaultLang ? en.data : { ...en.data, ...spanishText(en, es) },
      html: (lang === defaultLang ? en : es).rendered?.html ?? '',
      links: linksOf(en),
    };
  });
}

function checkOrder(english: English[]) {
  const published = english.map((project) => project.id);
  const unknown = projectOrder.filter((id) => !published.includes(id));
  if (unknown.length > 0) {
    throw new Error(`projectOrder in src/site.config.ts names a project that does not exist or is a draft: ${unknown.join(', ')}.`);
  }
  const missing = published.filter((id) => !projectOrder.includes(id));
  if (missing.length > 0) {
    throw new Error(`Published project not listed in projectOrder in src/site.config.ts: ${missing.join(', ')}.`);
  }
  if (!published.includes(featuredProject)) {
    throw new Error(`featuredProject in src/site.config.ts is not a published project: ${featuredProject}.`);
  }
}

function checkDomainLabels(english: English[]) {
  for (const { id, data } of english) {
    const lang = languages.find((lang) => !getCopy(lang).common.labels.domains[data.domain]);
    if (lang) {
      throw new Error(`src/copy/${lang}/common.ts: no label for the domain "${data.domain}" of the published project ${id}.`);
    }
  }
}

function checkSpanish(en: English, es: Spanish | undefined): asserts es is Spanish {
  const file = `src/content/projects-es/${en.id}.md`;
  if (!es) throw new Error(`Published project without its Spanish file: ${file}.`);

  for (const field of ['question', 'dataNote', 'disclaimer', 'coverAlt'] as const) {
    if (en.data[field] && !es.data[field]) {
      throw new Error(`${file}: "${field}" is missing. The English file has it.`);
    }
  }
  if (Boolean(en.body?.trim()) !== Boolean(es.body?.trim())) {
    throw new Error(`${file}: the write-up must exist in both languages or in neither.`);
  }
  const [count, countEs] = [en.data.screenshots?.length ?? 0, es.data.screenshots?.length ?? 0];
  if (count !== countEs) {
    throw new Error(`${file}: ${countEs} screenshots, but the English file has ${count}.`);
  }
}

/** Every text field, named one by one: a text missing in Spanish stays missing, it never falls back to English. */
function spanishText(en: English, es: Spanish) {
  const { title, summary, question, dataNote, disclaimer, coverAlt, appNote, screenshots } = es.data;
  return {
    title,
    summary,
    question,
    dataNote,
    disclaimer,
    coverAlt,
    appNote,
    screenshots: en.data.screenshots?.map(({ image }, index) => ({ image, ...screenshots![index] })),
  };
}

function linksOf({ data }: English): Project['links'] {
  const links = {
    appUrl: data.appUrl,
    repo: data.repo === PLACEHOLDER_LINK ? data.repo : data.repo && `${site.links.github}/${data.repo}`,
    excelUrl: data.excelUrl,
    videoUrl: data.videoUrl,
  };
  return Object.fromEntries(Object.entries(links).filter(([, url]) => url && url !== PLACEHOLDER_LINK));
}

export function projectPath(project: Project): string {
  return `/projects/${project.id}/`;
}

/** The cover to show. The schema requires coverAlt with a cover. */
export function coverOf(project: Project): { src: string; alt: string } | undefined {
  const { cover, coverAlt } = project.data;
  if (!cover) return undefined;
  return { src: cover, alt: coverAlt! };
}
