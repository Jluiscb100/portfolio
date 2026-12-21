// Índice de artículos y página de artículo.

import { site } from '../../site.config';
import type { Articles } from '../types';

export const articles: Articles = {
  index: {
    meta: { title: 'Artículos', description: 'Artículos de Luis Cruz, CFA, AFM.' },
    heading: 'Artículos',
    empty: 'Pronto habrá artículos',
    elsewhere: { label: 'Todos los proyectos', href: '/projects/' },
  },
  page: {
    author: site.shortName,
    readingTime: '{minutes} min de lectura',
    originalPublication: 'Publicado originalmente en {publication}',
    tags: 'Etiquetas',
    share: {
      heading: 'Compartir',
      linkedin: 'Compartir en LinkedIn',
      x: 'Compartir en X',
      copy: 'Copiar enlace',
      copied: 'Enlace copiado',
    },
    back: { label: 'Todos los artículos', href: '/articles/' },
  },
};
