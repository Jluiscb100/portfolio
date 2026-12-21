// Contact page (docs/PLAN.md section 2). No phone and no form.

import { site } from '../../site.config';
import { withoutScheme } from '../shared';
import type { Contact } from '../types';

export const contact: Contact = {
  meta: {
    title: 'Contact',
    description: 'Write to Luis Cruz, CFA, AFM, about a role or a project. Email, LinkedIn and GitHub.',
  },
  heading: 'Contact',
  paragraphs: [
    'Email is the best way to reach me. Tell me a little about the role or the project, and I’ll write back.',
    'I work remotely, and I’m glad to hear from teams in Latin America, Canada, the US and Europe.',
  ],
  channels: [
    { id: 'email', label: 'Email', text: site.email, href: `mailto:${site.email}` },
    { id: 'linkedin', label: 'LinkedIn', text: withoutScheme(site.links.linkedin), href: site.links.linkedin },
    { id: 'github', label: 'GitHub', text: withoutScheme(site.links.github), href: site.links.github },
  ],
};
