// Strings shared by every page.

import type { Common } from '../types';

export const common: Common = {
  nav: {
    projects: 'Projects',
    games: 'Games',
    articles: 'Articles',
    about: 'About',
    workWithMe: 'Work with me',
    contact: 'Contact',
  },
  skipLink: 'Skip to content',
  menuLabel: 'Menu',
  mainNavLabel: 'Main',
  languageSwitchLabel: 'Language',
  tableLabel: 'Table',
  enlargeImage: 'Enlarge the image',
  photoAlt: 'José Luis Cruz Balderas smiling, in a blue blazer, by a marina.',
  headline: 'I build the tools finance runs on.',
  subline:
    'CFA charterholder with the AFM accreditation, working on financial models, financial process automation and credit portfolio analytics.',
  privacyLine: 'This site counts its visits without cookies.',
  labels: {
    status: {
      live: 'Live',
      'in-construction': 'In construction',
      planned: 'Coming soon',
    },
    domains: {
      portfolio: 'Portfolio',
      credit: 'Credit',
      automation: 'Automation',
      modeling: 'Modeling',
      education: 'Education',
      trading: 'Trading',
    },
    projectLinks: {
      appUrl: 'Open app',
      repo: 'View code',
      excelUrl: 'Download Excel',
      videoUrl: 'Watch video',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist or has moved.',
    back: { label: 'Back to the home page', href: '/' },
  },
};
