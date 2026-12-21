// The shape of the page copy. Both languages follow it, so a missing string
// fails `astro check` (docs/CONTRACTS.md, "Languages"). Internal hrefs are
// root-relative and carry no language prefix: the page adds it.

import type { Lang, Link, NavKey, Tool } from '../site.config';

export type Status = 'live' | 'in-construction' | 'planned';
export type Domain = 'portfolio' | 'credit' | 'automation' | 'modeling' | 'education' | 'trading';
/** The language a text is written in, when it may differ from the page's. */
export type TextLang = Lang | 'fr';
/** The link fields of a project (docs/CONTRACTS.md). `repo` is a repository name. */
export type LinkField = 'appUrl' | 'repo' | 'excelUrl' | 'videoUrl';

export type Common = {
  nav: Record<NavKey, string>;
  // The first link of every page, for keyboard users.
  skipLink: string;
  // The button that opens the navigation on a narrow screen.
  menuLabel: string;
  // Accessible names.
  mainNavLabel: string;
  languageSwitchLabel: string;
  tableLabel: string;
  enlargeImage: string;
  photoAlt: string;
  headline: string;
  subline: string;
  // Shown in the footer only when analytics is on (src/lib/analytics.ts).
  privacyLine: string;
  labels: {
    status: Record<Status, string>;
    // `trading` is used only by a hidden draft and has no Spanish name yet.
    domains: Record<Exclude<Domain, 'trading'>, string> & { trading?: string };
    // Render a button only when the project has the field and its value is
    // not PLACEHOLDER_LINK.
    projectLinks: Record<LinkField, string>;
  };
  // The 404 page, shown in both languages at once.
  notFound: { title: string; text: string; back: Link };
};

export type Door = {
  // Matches the `audience` values of a project ("both" belongs to the two doors).
  id: 'hiring' | 'clients';
  label: string;
  description: string;
  links: Link[];
};

export type Home = {
  // The small label above the headline.
  eyebrow: string;
  doors: Door[];
  // The tools of the strip are `proofTools` in site.config.ts.
  proof: { items: string[] };
  featured: { heading: string; cta: string };
  // The section of project cards under the featured one.
  inConstruction: { heading: string; description: string; cta: Link };
  articles: { heading: string; cta: Link };
};

export type Projects = {
  index: {
    heading: string;
    intro: string;
    // `all` clears a filter; `domain` and `status` name the two groups.
    filters: { all: string; domain: string; status: string };
    // Replace {shown} and {total} with the two numbers.
    count: string;
    empty: string;
  };
  page: {
    // The single line a page shows in place of the lead and the body while its
    // entry has `placeholder: true`, by status.
    unfinished: Record<Exclude<Status, 'live'>, string>;
    dataNote: string;
    back: Link;
    // Closing calls to action, one per door.
    closing: { id: Door['id']; question: string; link: Link }[];
    // The button that opens an email with the project name in the subject.
    feedbackEmail: string;
  };
};

export type Articles = {
  index: {
    meta: { title: string; description: string };
    heading: string;
    // Shown while no published article exists.
    empty: string;
    // Closes the page in both states.
    elsewhere: Link;
  };
  page: {
    author: string;
    // Replace {minutes} with a whole number.
    readingTime: string;
    // Replace {publication} with the value of `originalPublication`.
    originalPublication: string;
    tags: string;
    // `copied` replaces `copy` for a moment after the link is copied.
    share: { heading: string; linkedin: string; x: string; copy: string; copied: string };
    back: Link;
  };
};

export type SkillGroup = {
  label: string;
  // Skills that are tools with an icon.
  tools: readonly Tool[];
  // Every other skill, as plain text.
  items: string[];
};

// A LinkedIn recommendation chosen by the maintainer. The recommender agreed to the
// use of the photo.
export type Testimonial = {
  // One string per paragraph, exactly as approved. Never edit, trim or
  // re-punctuate it.
  quote: string[];
  // The language of the quote, for its `lang` attribute.
  lang: Lang;
  name: string;
  role: string;
  roleLang: TextLang;
  // How the recommender worked with the maintainer, shown next to the date.
  relationship: string;
  date: string;
  // A file in public/images/testimonials/, 400x400. Show it round and as
  // provided.
  photo: { path: string; width: number; height: number; alt: string };
  profileUrl: string;
  // Shown with the quote when it is not the original text.
  note?: string;
};

// One card of the "Credentials" grid (docs/CONTRACTS.md). A credential without
// `image` shows the neutral icon; "Verify" renders only with `verifyUrl`.
export type Credential = {
  name: string;
  nameLang?: TextLang;
  issuer: string;
  issuerLang?: TextLang;
  // Month and year.
  date: string;
  verifyUrl?: string;
} & ({ image: string; imageAlt: string } | { image?: undefined; imageAlt?: undefined });

export type About = {
  meta: { title: string; description: string };
  heading: string;
  lead: string;
  story: { heading: string; paragraphs: string[]; link: Link };
  skills: { heading: string; intro: string; groups: SkillGroup[] };
  languages: { heading: string; items: { name: string; level: string }[] };
  education: {
    heading: string;
    items: { school: string; degree: string; years: string; note: string }[];
  };
  credentials: { heading: string; verifyLabel: string; items: Credential[] };
  honors: {
    heading: string;
    items: { name: string; issuer: string; date: string; note: string }[];
  };
  // Render the block only when `items` is not empty.
  testimonials: {
    heading: string;
    note: string;
    profileLabel: string;
    source: Link;
    items: Testimonial[];
  };
  cv: { heading: string; text: string; link: Link };
};

export type Area = {
  id: 'analytics' | 'automation' | 'models';
  title: string;
  problem: string;
  deliverable: string;
  format: string;
};

export type WorkWithMe = {
  meta: { title: string; description: string };
  heading: string;
  intro: string;
  // The label shown above each of the three parts of an area.
  labels: { problem: string; deliverable: string; format: string };
  areas: Area[];
  cta: { heading: string; text: string; link: Link };
};

export type Channel = {
  id: 'email' | 'linkedin' | 'github';
  label: string;
  // The text of the link, as a visitor reads it.
  text: string;
  href: string;
};

export type Contact = {
  meta: { title: string; description: string };
  heading: string;
  paragraphs: string[];
  channels: Channel[];
};

// One card of the Games page (docs/CONTRACTS.md, "Games").
export type Game = {
  title: string;
  summary: string;
  status: Status;
  languageNote?: string;
};

export type Games = {
  heading: string;
  intro: string;
  items: Game[];
};

export type Copy = {
  common: Common;
  home: Home;
  projects: Projects;
  articles: Articles;
  about: About;
  workWithMe: WorkWithMe;
  contact: Contact;
  games: Games;
};
