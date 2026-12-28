// Portada.

import { site } from '../../site.config';
import type { Home } from '../types';

export const home: Home = {
  eyebrow: 'Analítica de crédito y portafolios',
  doors: [
    {
      id: 'hiring',
      label: 'Para contratar',
      description: '¿Buscas cubrir un puesto o un contrato? Empieza por mi CV, mi perfil de LinkedIn o mi historia.',
      links: [
        { label: 'CV (en inglés)', href: site.cv.path, download: site.cv.saveAs },
        { label: 'LinkedIn', href: site.links.linkedin },
        { label: 'Sobre mí', href: '/about/' },
      ],
    },
    {
      id: 'clients',
      label: 'Para un proyecto',
      description:
        '¿Tienes datos financieros que deberían responder más preguntas? Los convierto en análisis, dashboards, modelos y procesos automatizados. Mira cómo puedo ayudar, o escríbeme.',
      links: [
        { label: 'Trabajemos juntos', href: '/work-with-me/' },
        { label: 'Contacto', href: '/contact/' },
      ],
    },
  ],
  proof: { items: ['CFA charterholder', 'Ex Nubank', 'Ex dLocal'] },
  featured: { heading: 'Proyecto destacado', cta: 'Ver proyecto' },
  inConstruction: {
    heading: 'Lo que estoy construyendo',
    description: 'Cada proyecto se publica cuando ya se puede abrir.',
    cta: { label: 'Todos los proyectos', href: '/projects/' },
  },
  articles: {
    heading: 'Artículos recientes',
    cta: { label: 'Todos los artículos', href: '/articles/' },
  },
};
