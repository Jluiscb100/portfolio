// Single source for the owner's identity, contact links, top navigation and
// page copy. Paths are root-relative with no base prefix; pages add the base
// with withBase(). Every string here is approved by the owner, except the ones
// marked DRAFT. The copy of About, Work with me and Contact lives in src/copy/.

// The stand-in for a link that does not exist yet. Allowed only in a content
// file marked `placeholder: true`; never render a link that has this value.
export const PLACEHOLDER_LINK = '#placeholder';

// Where the stand-in images live (public/images/placeholders/). Only the
// sample article (an article with `placeholder: true`) shows an image whose
// path starts with this prefix. The schema refuses one as the cover of any
// other article, and project pages skip it.
export const PLACEHOLDER_IMAGES = '/images/placeholders/';

export const site = {
  // The social preview image carries copies of `name`, `headline` and
  // `subline` (src/lib/social-preview.html): render it again if one changes.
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
  // The first link of every page, for keyboard users, and the label of the
  // button that opens the navigation on a narrow screen.
  skipLink: 'Skip to content',
  menuLabel: 'Menu',
} as const;

// Alt text of the social preview image (public/images/social/preview.png):
// "José Luis Cruz Balderas, CFA. I build the tools finance runs on."
export const socialImageAlt = `${site.name}. ${site.headline}`;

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
    // The line that counts the filtered list, for example "Showing 3 of 7
    // projects". Replace {shown} and {total} with the two numbers. The noun
    // follows the total: use `one` only when the total is 1, `other` otherwise.
    count: { one: string; other: string };
    // Shown when no project matches the chosen filters.
    empty: string;
  };
  page: {
    // The single line a project page shows in place of the lead and the body
    // while its entry has `placeholder: true` (docs/CONTRACTS.md).
    placeholder: string;
    // Heading of the data note. The three body headings come from the Markdown.
    dataNote: string;
    back: Link;
    // Closing calls to action, one per door. `id` matches a project's
    // `audience`; a project with "both" shows the two.
    closing: { id: Door['id']; question: string; link: Link }[];
  };
};

// Projects index and project page (docs/PLAN.md sections 2 and 4). Approved
// by the owner on 29 Nov 2026.
export const projectPages: ProjectPages = {
  index: {
    heading: 'Projects',
    intro: 'Every project has its own page, with the question behind it, how it works and what it leaves out.',
    filters: { all: 'All', domain: 'Domain', status: 'Status' },
    count: {
      one: 'Showing {shown} of {total} project',
      other: 'Showing {shown} of {total} projects',
    },
    empty: 'No projects match these filters yet.',
  },
  page: {
    placeholder: 'This project is in construction. The full write-up arrives when it goes live.',
    dataNote: 'Data note',
    back: { label: 'All projects', href: '/projects/' },
    closing: [
      { id: 'hiring', question: 'Hiring for this?', link: { label: 'About', href: '/about/' } },
      {
        id: 'clients',
        question: 'Want this for your team?',
        link: { label: 'Work with me', href: '/work-with-me/' },
      },
    ],
  },
};

export type ArticlePages = {
  index: {
    meta: { title: string; description: string };
    heading: string;
    // The one line the index shows while no published article exists, and the
    // link under it. Not visible while the sample article is listed.
    empty: string;
    elsewhere: Link;
  };
  // For the sample article (`placeholder: true`, docs/CONTRACTS.md): `badge`
  // goes on its card and on its page, `notice` at the top of its page.
  sample: { badge: string; notice: string };
  page: {
    // The author of every article (docs/CONTRACTS.md).
    author: string;
    // Reading time. Replace {minutes} with a whole number, at least 1.
    readingTime: string;
    // Only for an article with `originalPublication`. Replace {publication}
    // with the field's value (outlet and date).
    originalPublication: string;
    // Heading of the tag list at the bottom.
    tags: string;
    // Plain links, no tracking scripts. `copied` replaces `copy` for a moment
    // after the link is copied.
    share: { heading: string; linkedin: string; x: string; copy: string; copied: string };
    back: Link;
  };
};

// Articles index and article page (docs/PLAN.md section 2, docs/CONTRACTS.md).
// Approved by the owner on 29 Nov 2026.
export const articlePages: ArticlePages = {
  index: {
    meta: {
      title: 'Articles',
      description: 'Articles by Luis Cruz, CFA on finance and data.',
    },
    heading: 'Articles',
    empty: 'Articles are coming soon',
    elsewhere: { label: 'All projects', href: '/projects/' },
  },
  sample: {
    badge: 'Sample',
    notice: 'Sample article to preview the layout.',
  },
  page: {
    author: site.shortName,
    readingTime: '{minutes} min read',
    originalPublication: 'Originally published in {publication}',
    tags: 'Tags',
    share: {
      heading: 'Share',
      linkedin: 'Share on LinkedIn',
      x: 'Share on X',
      copy: 'Copy link',
      copied: 'Link copied',
    },
    back: { label: 'All articles', href: '/articles/' },
  },
};
