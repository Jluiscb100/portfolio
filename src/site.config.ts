// Single source for the owner's identity, contact links, top navigation and
// home page copy. Paths are root-relative with no base prefix; pages add the
// base with withBase(). Strings marked DRAFT wait for the owner's approval
// (listed under "Pending owner input" in docs/STATUS.md).

export const site = {
  name: 'José Luis Cruz Balderas, CFA',
  shortName: 'Luis Cruz, CFA',
  // Set to false at the v1 release (definition of done in docs/PLAN.md).
  noindex: true,
  headline: 'I build the tools finance runs on.',
  subline:
    'CFA charterholder working on credit portfolio analytics, financial models and finance automation. Ex-Nubank, ex-dLocal.',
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
    // DRAFT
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
  // One button per link field; render a button only when the project has the
  // field and its value is not "#placeholder".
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
  doors: Door[];
  proof: { items: string[]; tools: Tool[] };
  featured: { heading: string; cta: string };
  inConstruction: { heading: string; description: string; cta: Link };
  articles: { heading: string; cta: Link };
};

// Home page (docs/PLAN.md section 2). Door labels, link labels, proof items
// and the "In construction" and "Latest articles" headings come from the plan.
export const home: Home = {
  doors: [
    {
      id: 'hiring',
      label: 'Hiring',
      // DRAFT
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
      // DRAFT
      description:
        'Need credit portfolio analytics, finance automation or a financial model? See how I can help, or write to me.',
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
    // DRAFT (both)
    heading: 'Featured project',
    cta: 'View project',
  },
  inConstruction: {
    heading: 'In construction',
    // DRAFT
    description: 'What I am building now. Each project goes live when you can open it.',
    // DRAFT label
    cta: { label: 'All projects', href: '/projects/' },
  },
  articles: {
    heading: 'Latest articles',
    // DRAFT label
    cta: { label: 'All articles', href: '/articles/' },
  },
};
