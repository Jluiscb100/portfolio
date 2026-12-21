// Índice de proyectos y ficha de proyecto.

import type { Projects } from '../types';

export const projects: Projects = {
  index: {
    heading: 'Proyectos',
    intro: 'Cada proyecto tiene su propia página, con la pregunta que lo origina, cómo funciona y qué deja fuera.',
    filters: { all: 'Todos', domain: 'Área', status: 'Estado' },
    count: 'Mostrando {shown} de {total} proyectos',
    empty: 'Todavía no hay proyectos con estos filtros.',
  },
  page: {
    unfinished: {
      'in-construction': 'Este proyecto está en construcción. Vuelve pronto: aquí verás cómo funciona en cuanto se publique.',
      planned: 'Este proyecto viene en camino. Vuelve pronto: aquí verás cómo funciona en cuanto se publique.',
    },
    dataNote: 'Nota sobre los datos',
    back: { label: 'Todos los proyectos', href: '/projects/' },
    closing: [
      { id: 'hiring', question: '¿Necesitas este perfil?', link: { label: 'Sobre mí', href: '/about/' } },
      {
        id: 'clients',
        question: '¿Quieres esto para tu equipo?',
        link: { label: 'Trabajemos juntos', href: '/work-with-me/' },
      },
    ],
    feedbackEmail: 'Escríbeme tu opinión',
  },
};
