// Copy for the Contact page (docs/PLAN.md section 2). DRAFT: every string
// here waits for the owner's approval (docs/STATUS.md, "Pending owner input").
// No phone and no form in v1.

import { site } from '../site.config';

export type Channel = {
  id: 'email' | 'linkedin' | 'github';
  label: string;
  // The text of the link, as a visitor reads it.
  text: string;
  href: string;
};

export type Contact = {
  meta: { title: string; description: string };
  heading: string;
  paragraphs: string[];
  channels: Channel[];
};

// "https://www.linkedin.com/in/name/" reads better as "linkedin.com/in/name".
const withoutScheme = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

export const contact: Contact = {
  meta: {
    title: 'Contact',
    description: 'Write to Luis Cruz, CFA about a role or a project. Email, LinkedIn and GitHub.',
  },
  heading: 'Contact',
  paragraphs: [
    'Email is the best way to reach me. Tell me a little about the role or the project, and I’ll write back.',
    'I work remotely, and I’m glad to hear from teams in Latin America, Canada, the US and Europe.',
  ],
  channels: [
    { id: 'email', label: 'Email', text: site.email, href: `mailto:${site.email}` },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      text: withoutScheme(site.links.linkedin),
      href: site.links.linkedin,
    },
    { id: 'github', label: 'GitHub', text: withoutScheme(site.links.github), href: site.links.github },
  ],
};
