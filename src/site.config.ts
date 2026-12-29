// The values that do not depend on the language: identity, contact links, the
// project order and the switches of the site. Page copy lives in src/copy/,
// one folder per language. Paths are root-relative with no base prefix; pages
// add the base with withBase().

export const languages = ['en', 'es'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

// The options of the language switch, each written in its own language.
export const languageNames: Record<Lang, string> = { en: 'English', es: 'Español' };

// The stand-in for a link that does not exist yet. Allowed only in a content
// file marked `placeholder: true`; never render a link that has this value.
export const PLACEHOLDER_LINK = '#placeholder';

export const site = {
  // The social preview image carries copies of `name` and of the headline and
  // subline of each language (src/lib/social-preview.html): render it again if
  // one changes.
  name: 'José Luis Cruz Balderas, CFA, AFM',
  shortName: 'Luis Cruz, CFA, AFM',
  email: 'contact@luiscruzfinance.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/joseluiscruzbalderas/',
    // The GitHub user. A project's repo URL is this plus its `repo` field.
    github: 'https://github.com/Jluiscb100',
  },
  // One PDF, in English, for both languages. `saveAs` is the name it is saved with.
  cv: { path: '/cv/CV_Jose_Luis_Cruz_Balderas.pdf', saveAs: 'CV_Jose Luis Cruz Balderas.pdf' },
  photo: { path: '/images/profile/profile.jpg', width: 800, height: 800 },
} as const;

// The top navigation, in order. The labels are in `common.nav` of each copy.
export const nav = [
  { key: 'projects', path: '/projects/' },
  { key: 'games', path: '/games/' },
  { key: 'articles', path: '/articles/' },
  { key: 'about', path: '/about/' },
  { key: 'workWithMe', path: '/work-with-me/' },
  { key: 'contact', path: '/contact/' },
] as const;
export type NavKey = (typeof nav)[number]['key'];

// Project slugs, in the order shown, and the one featured on the home page.
export const projectOrder: readonly string[] = [
  'portfolio-optimizer',
  'financial-model-builder',
  'credit-portfolio-analytics',
  'prelegal',
];
export const featuredProject: string = 'portfolio-optimizer';

// Nav entries that can be hidden.
export const showGames: boolean = true;
export const showArticles: boolean = true;

// Umami site id. Empty: no analytics script loads.
export const analytics: { umamiWebsiteId: string } = { umamiWebsiteId: '1ca7c866-94d1-4be8-9526-237f06a91611' };

// Display names of the tools of the content schema, the same in both languages.
export const toolNames = {
  python: 'Python',
  sql: 'SQL',
  excel: 'Excel',
  vba: 'VBA',
  streamlit: 'Streamlit',
  scala: 'Scala',
  spark: 'Spark',
  databricks: 'Databricks',
  powerbi: 'Power BI',
  looker: 'Looker',
  astro: 'Astro',
  unity: 'Unity',
  nextjs: 'Next.js',
  typescript: 'TypeScript',
  fastapi: 'FastAPI',
} as const;

export type Tool = keyof typeof toolNames;

// The tools shown in the proof strip of the home page.
export const proofTools: readonly Tool[] = ['python', 'sql', 'excel'];

// `href` is a root-relative path (render with withBase()) or a full URL.
// `download` makes the link save the file, under that name.
export type Link = { label: string; href: string; download?: string };
