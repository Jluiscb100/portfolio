// Copy for the About page (docs/PLAN.md section 2). Approved by the owner on
// 29 Nov 2026, except what is marked DRAFT. Career facts come only from the
// owner's public LinkedIn profile.

import { site, type Link, type Tool } from '../site.config';

export type SkillGroup = {
  label: string;
  // Skills that are tools with an icon: keys of labels.tools in site.config.ts.
  tools: Tool[];
  // Every other skill, as plain text.
  items: string[];
};

// A LinkedIn recommendation chosen by the owner. The recommender agreed to the
// use of the photo.
export type Testimonial = {
  // The text the owner approved, character for character. Never edit, trim or
  // re-punctuate it. His only changes to the LinkedIn text: two typo fixes, one
  // omission marked with […] and one translation (see `note`).
  quote: string;
  name: string;
  role: string;
  // A short label for how the recommender worked with the owner, shown next
  // to the date.
  relationship: string;
  date: string;
  // A file in public/images/testimonials/, 400x400. Show it round and as
  // provided: no extra cropping, no filter, no color change.
  photo: { path: string; width: number; height: number; alt: string };
  // The recommender's own LinkedIn profile.
  profileUrl: string;
  // Shown with the quote when it is not the original text.
  note?: string;
};

// One card of the "Credentials" grid (docs/CONTRACTS.md, "Credentials (About
// page)"). A credential without `image` shows the neutral icon; the "Verify"
// link renders only when `verifyUrl` exists.
export type Credential = {
  name: string;
  issuer: string;
  // Month and year, as on the LinkedIn profile.
  date: string;
  // The credential's public verification page.
  verifyUrl?: string;
} & (
  | {
      // A badge image under /images/credentials/, shown as provided. Its alt
      // text is required with it.
      image: string;
      imageAlt: string;
    }
  // No digital badge: neither field.
  | { image?: undefined; imageAlt?: undefined }
);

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
  // `verifyLabel` is the text of each card's link to `verifyUrl`.
  credentials: { heading: string; verifyLabel: string; items: Credential[] };
  honors: {
    heading: string;
    items: { name: string; issuer: string; date: string; note: string }[];
  };
  // Render the block only when `items` is not empty. `profileLabel` is the
  // text of each card's link to `profileUrl`; `source` goes to the owner's
  // profile, where the recommendations can be read as they were written.
  testimonials: {
    heading: string;
    note: string;
    profileLabel: string;
    source: Link;
    items: Testimonial[];
  };
  cv: { heading: string; text: string; link: Link };
};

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
      'I like problems that don’t have a tool yet. Before I build one, I want to understand the process from the inside: who decides what, and with which numbers.',
      'In 2019 I joined PrimeiroPay early in its launch in Mexico, as a finance intern. My job was to match each day’s transactions against the bank files. Later I automated that reconciliation with Excel and VBA and cut processing time by 75%.',
      'dLocal acquired PrimeiroPay’s business in 2021. I became an operations analyst there, and the main operations contact for Argentina, Colombia and Ecuador. In 2022 I moved to a new two-person Business Optimization team. There, in three months, we improved processing margins by 15% across the merchant portfolio we optimized, through cost modeling.',
      'From 2022 to 2024 I did a two-year co-op program in Vancouver, alongside my CFA exam preparation. I also worked in accounting there, as a bookkeeper at EnWave and in accounts payable at B2Gold. I earned the CFA charter in 2025.',
      'At Nubank I was a business analyst in portfolio analytics, and the only finance profile on a team of engineers. I designed credit risk metrics for a new dashboard that covered Brazilian lending products and was later extended to Mexico. I also automated monthly credit monitoring reports for the lending teams.',
      'Since August 2026 I’ve worked independently on financial models, credit portfolio analytics and finance automation. I sat the Advanced Financial Modeler (AFM) exam, awaiting results, and I’m now preparing for the CAIA. I build with coding agents such as Claude Code, and the finance logic and the structure still come first. The projects on this site are where that work is taking shape.',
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
  // The five of the LinkedIn profile, the CFA charter first. Add one only when
  // the owner says so. The three badge images and verification URLs are the
  // owner's (29 Nov 2026); the images are used as provided. DELF B2 and PLIUL
  // have no digital badge and never get `image` or `verifyUrl`.
  // DRAFT (docs/STATUS.md, "Pending owner input"): the three `imageAlt` texts.
  credentials: {
    heading: 'Credentials',
    verifyLabel: 'Verify',
    items: [
      {
        name: 'Chartered Financial Analyst (CFA Charter)',
        issuer: 'CFA Institute',
        date: 'May 2025',
        image: '/images/credentials/cfa-charter.png',
        imageAlt: 'CFA Institute digital badge: CFA Charterholder.',
        verifyUrl: 'https://credentials.cfainstitute.org/83c5fe4c-7161-4389-93cc-166b87c34c83#acc.45ckjYie',
      },
      { name: 'DELF B2 (French)', issuer: 'France Éducation international', date: 'Oct 2026' },
      {
        name: 'Google Advanced Data Analytics Professional Certificate',
        issuer: 'Google',
        date: 'Dec 2025',
        image: '/images/credentials/google-advanced-data-analytics.png',
        imageAlt: 'Google digital badge: Advanced Data Analytics Certificate.',
        verifyUrl: 'https://www.credly.com/badges/677f85d8-44ec-4fad-ac6c-d4336903c3a3/public_url',
      },
      {
        name: 'McKinsey.org Forward Program',
        issuer: 'McKinsey & Company',
        date: 'Jul 2025',
        image: '/images/credentials/mckinsey-forward.png',
        imageAlt: 'McKinsey.org digital badge: Forward.',
        verifyUrl: 'https://www.credly.com/badges/70308c4a-721b-4fb0-b2fd-5d3c076b48b1/public_url',
      },
      {
        name: 'Diplomado en Liderazgo Ignaciano Universitario Latinoamericano (PLIUL)',
        issuer: 'AUSJAL',
        date: 'Dec 2020',
      },
    ],
  },
  // Worded as the Honors & Awards entry of the LinkedIn profile.
  honors: {
    heading: 'Honors',
    items: [
      {
        name: 'First Place Overall',
        issuer: 'Talavera Valley Hackathon',
        date: 'Nov 2026',
        note: 'Co-designed a retirement-focused WealthTech project that won first place overall among 33 teams, selected by a jury that included Fondo de Fondos’ VP of Venture Capital and Afore Banamex’s Head of Equities.',
      },
    ],
  },
  testimonials: {
    heading: 'What colleagues say',
    note: 'Recommendations from my LinkedIn profile.',
    profileLabel: 'LinkedIn profile',
    source: { label: 'Read them on LinkedIn', href: site.links.linkedin },
    // The owner's four, in his order. Names, roles, labels, dates and links as
    // he gave them.
    items: [
      {
        quote:
          'José is an absolute beast! He has a great knowledge in finance and also in programming and data. This makes him an incredible asset to any team. Also, he is great to work with - team player, really tries to find good solutions that really bring value and, last but not less important, is a great guy.',
        name: 'Fernando Garcia',
        role: 'VP Product, Cross-Border Payments',
        relationship: 'Same team',
        date: 'May 2024',
        photo: { path: '/images/testimonials/fernando-garcia.jpg', width: 400, height: 400, alt: 'Fernando Garcia' },
        profileUrl: 'https://www.linkedin.com/in/fernandogogarcia/',
      },
      {
        quote:
          'Luis is extremely capable contractor who was able to pick up and learn his responsibilities and duties quickly with minimal errors. He is a team player willing to join and jump in whenever needed and would be an asset to any team.',
        name: 'Laura Smart',
        role: 'Corporate Controller, EnWave',
        relationship: 'Senior colleague',
        date: 'May 2024',
        photo: { path: '/images/testimonials/laura-smart.jpg', width: 400, height: 400, alt: 'Laura Smart' },
        profileUrl: 'https://www.linkedin.com/in/laurasmart/',
      },
      {
        quote:
          'Jose is a professional with a solid and complete academic preparation. […] His passion for finance and his willingness to dedicate himself fully to that discipline is evident.',
        name: 'Agustin Gandara',
        role: 'Business Optimization Manager, dLocal',
        relationship: 'Direct manager',
        date: 'Mar 2023',
        photo: { path: '/images/testimonials/agustin-gandara.jpg', width: 400, height: 400, alt: 'Agustin Gandara' },
        profileUrl: 'https://www.linkedin.com/in/agustingandara/',
      },
      {
        quote:
          'For 4 years, I had the pleasant experience of working with José Luis, as well as learning from him. He has great programming skills and excels in analyzing information to solve any issue. Working in a team with him is enjoyable as he effectively communicates his knowledge in a dynamic manner.',
        name: 'Ana Laura Martínez',
        role: 'Regional Business Assurance Lead',
        relationship: 'Same team',
        date: 'Apr 2023',
        photo: {
          path: '/images/testimonials/ana-laura-martinez.jpg',
          width: 400,
          height: 400,
          alt: 'Ana Laura Martínez',
        },
        profileUrl: 'https://www.linkedin.com/in/ana-laura-mart%C3%ADnez-57881420a/',
        note: 'Translated from Spanish',
      },
    ],
  },
  cv: {
    heading: 'CV',
    text: 'Prefer a document? Here is my CV as a PDF.',
    link: { label: 'Download CV', href: site.cv.path, placeholder: site.cv.placeholder },
  },
};
