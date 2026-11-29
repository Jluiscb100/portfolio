// Copy for the About page (docs/PLAN.md section 2). DRAFT: every string here
// waits for the owner's approval (docs/STATUS.md, "Pending owner input").
// Career facts come only from the owner's public LinkedIn profile.

import { site, type Link, type Tool } from '../site.config';

export type SkillGroup = {
  label: string;
  // Skills that are tools with an icon: keys of labels.tools in site.config.ts.
  tools: Tool[];
  // Every other skill, as plain text.
  items: string[];
};

export type Testimonial = {
  // The recommendation exactly as written on LinkedIn. Never edit or trim it.
  quote: string;
  // Language of the quote, for the `lang` attribute.
  lang: 'en' | 'es';
  // The recommender's name as it appears on LinkedIn. Missing until the owner gives it.
  name?: string;
  role: string;
  relationship: string;
  date: string;
  // The owner picks which recommendations go on the site. Only picked ones are shown.
  picked: boolean;
};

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
  credentials: { heading: string; items: { name: string; issuer: string; date: string }[] };
  // Render the block only when `items` is not empty.
  testimonials: { heading: string; note: string; source: Link; items: Testimonial[] };
  cv: { heading: string; text: string; link: Link };
};

// OWNER TO PICK. The candidates are kept out of the repo until the owner picks.
// Add a recommendation here only with `picked: true`, the text confirmed against
// LinkedIn and the recommender's name.
const testimonialCandidates: Testimonial[] = [
];

export const about: About = {
  meta: {
    title: 'About',
    description:
      'CFA charterholder in Mexico City working on credit portfolio analytics, financial models and finance automation. My story, skills, education and CV.',
  },
  heading: 'About',
  lead: 'I’m a CFA charterholder in Mexico City. My work sits between finance and data: credit portfolio analytics, financial models and automation.',
  story: {
    heading: 'My story',
    paragraphs: [
      'I like problems that don’t have a tool yet. Before I build one, I want to understand the process from the inside: who decides what, and with which numbers. That habit comes from how I started.',
      'In 2019 I joined PrimeiroPay early in its launch in Mexico, as a finance intern. My job was to match each day’s transactions against the bank files. Later I automated that reconciliation with Excel and VBA.',
      'dLocal acquired PrimeiroPay’s business in 2021. I became an operations analyst there, and the main operations contact for Argentina, Colombia and Ecuador. In 2022 I moved to a new two-person Business Optimization team. There I worked on processing margins through cost modeling.',
      'From 2022 to 2024 I was in Vancouver for a two-year co-op program, which I completed alongside my CFA exam preparation. I also worked in accounting there, as a bookkeeper at EnWave and in accounts payable at B2Gold. I earned the CFA charter in 2025.',
      'At Nubank I was a business analyst in portfolio analytics, and the only finance profile on a team of engineers. I designed credit risk metrics for a new dashboard that covered Brazilian lending products and was later extended to Mexico. I also automated monthly credit monitoring reports for the lending teams.',
      'Since August 2026 I’ve worked independently on financial models, credit portfolio analytics and finance automation. I build with coding agents such as Claude Code, and the finance logic and the structure still come first. The projects on this site are where that work is taking shape.',
    ],
    link: { label: 'See the projects', href: '/projects/' },
  },
  skills: {
    heading: 'Skills',
    intro: 'The topics and tools I work with. The projects show how.',
    groups: [
      {
        label: 'Finance',
        tools: [],
        items: [
          'Financial modeling',
          'Three-statement modeling',
          'Credit risk',
          'Vintage analysis',
          'Cohort analysis',
          'Portfolio optimization',
          'Valuation',
          'Forecasting',
        ],
      },
      {
        label: 'Data and tools',
        tools: ['python', 'sql', 'excel', 'vba', 'streamlit', 'scala', 'spark', 'databricks', 'looker', 'powerbi'],
        items: ['Claude Code', 'Git', 'GitHub', 'ETL', 'Data visualization'],
      },
      {
        label: 'Payments and finance operations',
        tools: [],
        items: [
          'Payment processing',
          'Merchant acquiring',
          'Cross-border payments',
          'Chargebacks',
          'Reconciliation',
          'Accounts payable',
          'QuickBooks',
          'Sage X3',
        ],
      },
    ],
  },
  languages: {
    heading: 'Languages',
    items: [
      { name: 'Spanish', level: 'Native or bilingual' },
      { name: 'English', level: 'Full professional' },
      { name: 'French', level: 'Professional working' },
      { name: 'Portuguese', level: 'Limited working' },
    ],
  },
  education: {
    heading: 'Education',
    items: [
      {
        school: 'Universidad Iberoamericana',
        degree: 'Bachelor’s degree, Finance',
        years: '2016 to 2021',
        note: 'Full-tuition scholarship. Grade: 9.2/10.',
      },
      {
        school: 'ILAC International College',
        degree: 'Diploma, Sales and Marketing',
        years: '2022 to 2024',
        note: 'Two-year co-op program in Vancouver, completed alongside CFA exam preparation.',
      },
      {
        school: 'Nueva Escuela Tecnológica',
        degree: 'Technical High School Diploma, Information Technology Management',
        years: '2013 to 2016',
        note: 'Programming, databases and web design.',
      },
    ],
  },
  credentials: {
    heading: 'Licenses and certifications',
    items: [
      { name: 'Chartered Financial Analyst (CFA Charter)', issuer: 'CFA Institute', date: 'May 2025' },
      { name: 'DELF B2 (French)', issuer: 'France Éducation international', date: 'Oct 2026' },
      {
        name: 'Google Advanced Data Analytics Professional Certificate',
        issuer: 'Google',
        date: 'Dec 2025',
      },
      { name: 'McKinsey.org Forward Program', issuer: 'McKinsey & Company', date: 'Jul 2025' },
      {
        name: 'Diplomado en Liderazgo Ignaciano Universitario Latinoamericano (PLIUL)',
        issuer: 'AUSJAL',
        date: 'Dec 2020',
      },
    ],
  },
  testimonials: {
    heading: 'What colleagues say',
    note: 'Recommendations from my LinkedIn profile, quoted as written.',
    source: { label: 'Read them on LinkedIn', href: site.links.linkedin },
    items: testimonialCandidates.filter((testimonial) => testimonial.picked),
  },
  cv: {
    heading: 'CV',
    text: 'Prefer a document? Here is my CV as a PDF.',
    link: { label: 'Download CV', href: site.cv.path, placeholder: site.cv.placeholder },
  },
};
