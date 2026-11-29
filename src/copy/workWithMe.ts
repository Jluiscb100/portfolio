// Copy for the Work with me page (docs/PLAN.md section 2). DRAFT: every
// string here waits for the owner's approval (docs/STATUS.md, "Pending owner
// input"). No prices, terms, client names, promised results or timelines.

import { site, type Link } from '../site.config';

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
  // There is no scheduling link: both the email and the call start with an email.
  cta: { heading: string; text: string; link: Link };
};

export const workWithMe: WorkWithMe = {
  meta: {
    title: 'Work with me',
    description:
      'Three kinds of projects for fintechs, lenders and finance teams: portfolio and credit analytics, finance automation, and financial models.',
  },
  heading: 'Work with me',
  intro:
    'I help fintechs, lenders and finance teams with three kinds of work. In all of them I begin with your process as it runs today. A tool only helps if it fits the way decisions are made.',
  labels: {
    problem: 'The typical problem',
    deliverable: 'What you get',
    format: 'How we work',
  },
  areas: [
    {
      id: 'analytics',
      title: 'Portfolio and credit analytics',
      problem:
        'Your loan book is growing and the totals look fine, but nobody can say how each cohort is really performing. Or the answer exists, spread across queries and spreadsheets that one person understands.',
      deliverable:
        'Portfolio metrics such as delinquency, roll rates and vintage curves, defined in writing and calculated on your data. They usually end up in a dashboard your team can open and question.',
      format:
        'A remote project with a scope we agree on first. You keep the code, the metric definitions and a note on the data, the assumptions and what is left out.',
    },
    {
      id: 'automation',
      title: 'Finance automation',
      problem:
        'Someone on your team spends hours on the same reconciliation, report or invoice process, every day or every month. It works, but it depends on one person and a fragile spreadsheet.',
      deliverable:
        'The process automated in Python or Excel, with the checks of the manual version written into it. It comes with short documentation, so your team can run it and change it without me.',
      format:
        'Remote. I ask to see the process done by hand first. Then I build it in steps you can test with your own files.',
    },
    {
      id: 'models',
      title: 'Financial models',
      problem:
        'You need a model for a plan, a budget or a funding conversation, and the one you have is hard to trust. Some numbers are typed in, and nobody remembers where they came from.',
      deliverable:
        'A model in Excel or Python, for example a three-statement model, with the data and the assumptions in plain sight. You can change an assumption and follow what moves.',
      format: 'Remote. You receive the file or the code, with a short note on sources, assumptions and limits.',
    },
  ],
  cta: {
    heading: 'Have a problem like one of these?',
    text: 'Write me a few lines about it. I’ll reply by email, and if it helps we can set up a short call.',
    link: { label: 'Email me', href: `mailto:${site.email}` },
  },
};
