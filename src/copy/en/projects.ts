// Projects index and project page (docs/PLAN.md sections 2 and 4).

import type { Projects } from '../types';

export const projects: Projects = {
  index: {
    heading: 'Projects',
    intro: 'Every project has its own page, with the question behind it, how it works and what it leaves out.',
    filters: { all: 'All', domain: 'Domain', status: 'Status' },
    count: 'Showing {shown} of {total} projects',
    empty: 'No projects match these filters yet.',
  },
  page: {
    unfinished: {
      'in-construction': 'This project is in construction. Come back soon to see how it works.',
      planned: 'This project is on its way. Come back soon to see how it works.',
    },
    dataNote: 'Data note',
    back: { label: 'All projects', href: '/projects/' },
    closing: [
      { id: 'hiring', question: 'Hiring for this?', link: { label: 'About', href: '/about/' } },
      { id: 'clients', question: 'Want this for your team?', link: { label: 'Work with me', href: '/work-with-me/' } },
    ],
    feedbackEmail: 'Email me your feedback',
  },
};
