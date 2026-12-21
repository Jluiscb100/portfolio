// Home page (docs/PLAN.md section 2).

import { site } from '../../site.config';
import type { Home } from '../types';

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
  proof: { items: ['CFA charterholder', 'Ex-Nubank', 'Ex-dLocal'] },
  featured: { heading: 'Featured project', cta: 'View project' },
  inConstruction: {
    heading: 'What I’m building',
    description: 'Each project goes live when you can open it.',
    cta: { label: 'All projects', href: '/projects/' },
  },
  articles: {
    heading: 'Latest articles',
    cta: { label: 'All articles', href: '/articles/' },
  },
};
