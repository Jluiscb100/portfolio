// The language of a page comes from its URL: English at the root, Spanish
// under /es/ with the same slugs. A component that shows copy reads it with
// langOf(Astro.url) and passes it to getCopy().

import type { TextLang } from '../copy';
import { defaultLang, languages, type Lang } from '../site.config';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function langOf(url: URL): Lang {
  const [segment] = url.pathname.slice(base.length + 1).split('/');
  return languages.find((lang) => lang === segment) ?? defaultLang;
}

/** The `lang` attribute of a text on a page: only when the two languages differ. */
export function otherLang(text: TextLang | undefined, page: Lang): TextLang | undefined {
  return text === page ? undefined : text;
}

/** The path of a page without the deploy base and without its language: "/projects/". */
export function pagePath(url: URL): string {
  const path = url.pathname.slice(base.length);
  const lang = langOf(url);
  return lang === defaultLang ? path : path.slice(lang.length + 1);
}

/** The [...lang] route parameter: none for English, "es" for Spanish. */
export function langParam(lang: Lang): string | undefined {
  return lang === defaultLang ? undefined : lang;
}

/** getStaticPaths() of a page that exists once per language. */
export function languagePaths() {
  return languages.map((lang) => ({ params: { lang: langParam(lang) } }));
}
