// Single source for the owner's identity, contact links and top navigation.
// Paths are root-relative with no base prefix; the layout adds the base.
// Copy here is limited to what docs/PLAN.md section 2 marks as approved.

export const site = {
  name: 'José Luis Cruz Balderas, CFA',
  shortName: 'Luis Cruz, CFA',
  // Set to false at the v1 release (definition of done in docs/PLAN.md).
  noindex: true,
  headline: 'I build the tools finance runs on.',
  subline:
    'CFA charterholder working on credit portfolio analytics, financial models and finance automation. Ex-Nubank, ex-dLocal.',
  email: 'joseluis.cruz201102@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/joseluiscruzbalderas/',
    github: 'https://github.com/Jluiscb100',
  },
  nav: [
    { label: 'Projects', path: '/projects/' },
    { label: 'Articles', path: '/articles/' },
    { label: 'About', path: '/about/' },
    { label: 'Work with me', path: '/work-with-me/' },
    { label: 'Contact', path: '/contact/' },
  ],
} as const;
