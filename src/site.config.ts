// Single source for the owner's identity, contact links, top navigation and
// page copy. Paths are root-relative with no base prefix; pages add the base
// with withBase(). Strings marked DRAFT wait for the owner's approval (listed
// under "Pending owner input" in docs/STATUS.md); the rest is approved.

// The stand-in for a link that does not exist yet. Allowed only in a content
// file marked `placeholder: true`; never render a link that has this value.
export const PLACEHOLDER_LINK = '#placeholder';

export const site = {
  name: 'José Luis Cruz Balderas, CFA',
  shortName: 'Luis Cruz, CFA',
  // Set to false at the v1 release (definition of done in docs/PLAN.md).
  noindex: true,
  headline: 'I build the tools finance runs on.',
  subline: 'CFA charterholder working on credit portfolio analytics, financial models and finance automation.',
  email: 'joseluis.cruz201102@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/joseluiscruzbalderas/',
    github: 'https://github.com/Jluiscb100',
  },
  // PLACEHOLDER: a one-page stand-in PDF until the new CV arrives. Replace the
  // file, point `path` at it and delete `placeholder`.
  cv: { path: '/cv/cv-placeholder.pdf', placeholder: true },
  photo: {
    path: '/images/profile/profile.jpg',
    width: 800,
    height: 800,
    alt: 'José Luis Cruz Balderas smiling, in a blue blazer, by a marina.',
  },
  nav: [
    { label: 'Projects', path: '/projects/' },
    { label: 'Articles', path: '/articles/' },
    { label: 'About', path: '/about/' },
    { label: 'Work with me', path: '/work-with-me/' },
    { label: 'Contact', path: '/contact/' },
  ],
} as const;

// Display names for the values of the content schema (docs/CONTRACTS.md).
export const labels = {
  tools: {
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
  },
  status: {
    live: 'Live',
    'in-construction': 'In construction',
    planned: 'Planned',
  },
  // DRAFT (all six)
  domains: {
    portfolio: 'Portfolio',
    credit: 'Credit',
    automation: 'Automation',
    modeling: 'Modeling',
    education: 'Education',
    trading: 'Trading',
  },
  // One button per link field; render a button only when the project has the
  // field and its value is not PLACEHOLDER_LINK.
  projectLinks: {
    appUrl: 'Open app',
    repoUrl: 'View code',
    excelUrl: 'Download Excel',
    videoUrl: 'Watch video',
  },
} as const;

export type Tool = keyof typeof labels.tools;

// `href` is a root-relative path (render with withBase()) or a full URL.
// `placeholder` marks a target that is a stand-in, not the real thing.
export type Link = { label: string; href: string; placeholder?: boolean };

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
  proof: { items: string[]; tools: Tool[] };
  featured: { heading: string; cta: string };
  inConstruction: { heading: string; description: string; cta: Link };
  articles: { heading: string; cta: Link };
};

// Home page (docs/PLAN.md section 2). Approved by the owner on 28 Nov 2026.
export const home: Home = {
  eyebrow: 'Credit & Portfolio Analytics',
  doors: [
    {
      id: 'hiring',
      label: 'Hiring',
      description: 'Hiring for a role or a contract? Start with my CV, my LinkedIn profile or my story.',
      links: [
        { label: 'CV', href: site.cv.path, placeholder: site.cv.placeholder },
        { label: 'LinkedIn', href: site.links.linkedin },
        { label: 'About', href: '/about/' },
      ],
    },
    {
      id: 'clients',
      label: 'Need a project done',
      description:
        'Have financial data that should be answering more questions? I turn it into analysis, dashboards, models and automated processes. See how I can help, or write to me.',
      links: [
        { label: 'Work with me', href: '/work-with-me/' },
        { label: 'Contact', href: '/contact/' },
      ],
    },
  ],
  proof: {
    items: ['CFA charterholder', 'Ex-Nubank', 'Ex-dLocal'],
    tools: ['python', 'sql', 'excel'],
  },
  featured: {
    heading: 'Featured project',
    cta: 'View project',
  },
  // The section of project cards. The key keeps its first name; the title the
  // owner chose is "What I’m building". The status label stays "In construction".
  inConstruction: {
    heading: 'What I’m building',
    description: 'What I am building now. Each project goes live when you can open it.',
    cta: { label: 'All projects', href: '/projects/' },
  },
  articles: {
    heading: 'Latest articles',
    cta: { label: 'All articles', href: '/articles/' },
  },
};

export type ProjectPages = {
  index: {
    heading: string;
    intro: string;
    // `all` is the option that clears a filter; `domain` and `status` name the
    // two filter groups. Option names come from labels.domains and labels.status.
    filters: { all: string; domain: string; status: string };
    // Shown when no project matches the chosen filters.
    empty: string;
  };
  page: {
    // Heading of the data note. The four body headings come from the Markdown.
    dataNote: string;
    back: Link;
    // Closing calls to action, one per door. `id` matches a project's
    // `audience`; a project with "both" shows the two.
    closing: { id: Door['id']; question: string; link: Link }[];
  };
};

// Projects index and project page (docs/PLAN.md sections 2 and 4). The two
// closing questions and "Data note" come from the plan; "Projects" and the
// link labels repeat approved labels.
export const projectPages: ProjectPages = {
  index: {
    heading: 'Projects',
    // DRAFT
    intro: 'Every project has its own page, with the question behind it, how it works and what it leaves out.',
    // DRAFT (all three)
    filters: { all: 'All', domain: 'Domain', status: 'Status' },
    // DRAFT
    empty: 'No projects match these filters yet.',
  },
  page: {
    dataNote: 'Data note',
    back: { label: 'All projects', href: '/projects/' },
    closing: [
      // DRAFT: the target and its label (the same link as in the Hiring door).
      { id: 'hiring', question: 'Hiring for this?', link: { label: 'About', href: '/about/' } },
      // DRAFT: the target and its label (the same link as in the other door).
      {
        id: 'clients',
        question: 'Want this for your team?',
        link: { label: 'Work with me', href: '/work-with-me/' },
      },
    ],
  },
};
