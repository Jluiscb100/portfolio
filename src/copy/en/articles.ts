// Articles index and article page (docs/CONTRACTS.md).

import { site } from '../../site.config';
import type { Articles } from '../types';

export const articles: Articles = {
  index: {
    meta: { title: 'Articles', description: 'Articles by Luis Cruz, CFA, AFM.' },
    heading: 'Articles',
    empty: 'Articles are coming soon',
    elsewhere: { label: 'All projects', href: '/projects/' },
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
