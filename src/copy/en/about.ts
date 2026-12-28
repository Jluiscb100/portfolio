// About page (docs/PLAN.md section 2). Career facts come only from the
// maintainer's public LinkedIn profile.

import { site } from '../../site.config';
import { credentials, englishQuotes, monthYear, recommenders, skillTools } from '../shared';
import type { About, Testimonial } from '../types';

const recommendation = (
  key: keyof typeof recommenders,
  quote: string[],
  relationship: string,
  note?: string,
): Testimonial => {
  const { month, ...person } = recommenders[key];
  return { ...person, date: monthYear(month, 'en'), quote, lang: 'en', relationship, note };
};

export const about: About = {
  meta: {
    title: 'About',
    description:
      'CFA charterholder working on credit portfolio analytics, financial models and finance automation. My story, skills, education and CV.',
  },
  heading: 'About',
  lead: 'I’m a CFA charterholder with the Advanced Financial Modeler (AFM) accreditation, working where finance meets data: financial models, credit portfolio analytics and automation for fintech, payments and lending teams.',
  story: {
    heading: 'My story',
    paragraphs: [
      'I like problems that don’t have a tool yet. Before I build one, I want to understand the process from the inside: who decides what, and with which numbers.',
      'In 2019 I joined PrimeiroPay early in its launch in Mexico, as a finance intern. My job was to match each day’s transactions against the bank files. Later I automated that reconciliation with Excel and VBA and cut processing time by 75%.',
      'dLocal acquired PrimeiroPay’s business in 2021. I became an operations analyst there, and the main operations contact for Argentina, Colombia and Ecuador. In 2022 I moved to a new two-person Business Optimization team. There, in three months, we improved processing margins by 15% across the merchant portfolio we optimized, through cost modeling.',
      'From 2022 to 2024 I did a two-year co-op program in Vancouver, alongside my CFA exam preparation. I also worked in accounting there, as a bookkeeper at EnWave and in accounts payable at B2Gold. I earned the CFA charter in 2025.',
      'At Nubank I was a business analyst in portfolio analytics, and the only finance profile on a team of engineers. I designed credit risk metrics for a new dashboard that covered Brazilian lending products and was later extended to Mexico. I also automated monthly credit monitoring reports for the lending teams.',
      'Since August 2026 I’ve worked independently on financial models, credit portfolio analytics and finance automation. In December 2026 I earned the Advanced Financial Modeler (AFM) accreditation, and I’m now preparing for the Chartered Alternative Investment Analyst (CAIA). I’ve brought AI into the way I work. I used to code my tools myself; today I build them with the support of AI agents in Claude Code. The finance logic and the project structure still come from me, because a tool is only as good as the logic behind it. The projects on this site are where that work is taking shape.',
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
        tools: skillTools,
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
  // Add a credential only when the maintainer says so.
  credentials: {
    heading: 'Credentials',
    verifyLabel: 'Verify',
    items: [
      {
        ...credentials.cfa,
        date: monthYear(credentials.cfa.month, 'en'),
        imageAlt: 'CFA Institute digital badge: CFA Charterholder.',
      },
      {
        ...credentials.afm,
        date: monthYear(credentials.afm.month, 'en'),
        imageAlt: 'Financial Modeling Institute digital badge: Advanced Financial Modeler (AFM).',
      },
      { ...credentials.delf, date: monthYear(credentials.delf.month, 'en') },
      {
        ...credentials.google,
        date: monthYear(credentials.google.month, 'en'),
        imageAlt: 'Google digital badge: Advanced Data Analytics Certificate.',
      },
      {
        ...credentials.mckinsey,
        date: monthYear(credentials.mckinsey.month, 'en'),
        imageAlt: 'McKinsey.org digital badge: Forward.',
      },
      { ...credentials.pliul, date: monthYear(credentials.pliul.month, 'en') },
    ],
  },
  // Worded as the Honors & Awards entry of the LinkedIn profile.
  honors: {
    heading: 'Honors',
    items: [
      {
        name: 'First Place Overall',
        issuer: 'Talavera Valley Hackathon',
        date: monthYear('2026-11', 'en'),
        note: 'Co-designed a retirement-focused WealthTech project that won first place overall among 29 teams, selected by a jury that included Fondo de Fondos’ VP of Venture Capital and the Head of Equities of a major Mexican pension fund.',
      },
    ],
  },
  testimonials: {
    heading: 'What colleagues say',
    note: 'Recommendations from my LinkedIn profile.',
    profileLabel: 'LinkedIn profile',
    source: { label: 'Read them on LinkedIn', href: site.links.linkedin },
    items: [
      recommendation('fernando', englishQuotes.fernando, 'Same team'),
      recommendation('laura', englishQuotes.laura, 'Senior colleague'),
      recommendation('agustin', englishQuotes.agustin, 'Direct manager'),
      recommendation(
        'anaLaura',
        [
          'For 4 years, I had the pleasant experience of working with José Luis, as well as learning from him. He has great programming skills and excels in analyzing information to solve any issue. Working in a team with him is enjoyable as he effectively communicates his knowledge in a dynamic manner.',
        ],
        'Same team',
        'Translated from Spanish',
      ),
    ],
  },
  cv: {
    heading: 'CV',
    text: 'Prefer a document? Here is my CV as a PDF.',
    link: { label: 'Download CV', href: site.cv.path, download: site.cv.saveAs },
  },
};
