// Work with me page (docs/PLAN.md section 2). No prices, client names,
// promised results or timelines.

import { site } from '../../site.config';
import type { WorkWithMe } from '../types';

export const workWithMe: WorkWithMe = {
  meta: {
    title: 'Work with me',
    description:
      'Projects for fintechs, lenders and finance teams, where finance meets data. Examples: financial models, financial process automation, and portfolio and credit analytics.',
  },
  heading: 'Work with me',
  intro:
    'My work sits where finance meets data. I help fintechs, lenders and finance teams understand their numbers, automate their processes and decide with more confidence. I always begin with your process as it runs today: a tool only helps if it fits the way decisions are made. Below are three examples of projects. If yours looks different, tell me about it.',
  labels: {
    problem: 'The typical problem',
    deliverable: 'What you get',
    format: 'How we work',
  },
  areas: [
    {
      id: 'models',
      title: 'Financial models',
      problem:
        'You need a model for a plan, a budget or a funding conversation, and the one you have is hard to trust. Some numbers are typed in, and nobody remembers where they came from.',
      deliverable:
        'A model in Excel or Python, for example a three-statement model, with the data and the assumptions in plain sight. You can change an assumption and follow what moves.',
      format: 'Remote. You receive the file or the code, with a short note on sources, assumptions and limits.',
    },
    {
      id: 'automation',
      title: 'Financial process automation',
      problem:
        'Someone on your team spends hours on the same reconciliation, report or invoice process, every day or every month. It works, but it depends on one person and a fragile spreadsheet.',
      deliverable:
        'The process automated in Python or Excel, with the checks of the manual version written into it. It comes with short documentation, so your team can run it and change it without me.',
      format:
        'Remote. I ask to see the process done by hand first. Then I build it in steps you can test with your own files.',
    },
    {
      id: 'analytics',
      title: 'Portfolio and credit analytics',
      problem:
        'Your loan book is growing and the totals look fine, but nobody can say how each cohort is really performing. Or the answer exists, spread across queries and spreadsheets that one person understands.',
      deliverable:
        'Portfolio metrics such as delinquency, roll rates and vintage curves, defined in writing and calculated on your data. They can live in a dashboard your team can open and question.',
      format:
        'A remote project with a scope we agree on first. You keep the code, the metric definitions and a note on the data, the assumptions and what is left out.',
    },
  ],
  cta: {
    heading: 'Have a problem like one of these?',
    text: 'Write me a few lines about it. I’ll reply by email, and if it helps we can set up a short call.',
    link: { label: 'Email me', href: `mailto:${site.email}` },
  },
};
