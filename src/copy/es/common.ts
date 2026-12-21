// Textos comunes a todas las páginas.

import type { Common } from '../types';

export const common: Common = {
  nav: {
    projects: 'Proyectos',
    games: 'Juegos',
    articles: 'Artículos',
    about: 'Sobre mí',
    workWithMe: 'Trabajemos juntos',
    contact: 'Contacto',
  },
  skipLink: 'Saltar al contenido',
  menuLabel: 'Menú',
  mainNavLabel: 'Principal',
  languageSwitchLabel: 'Idioma',
  tableLabel: 'Tabla',
  enlargeImage: 'Ampliar la imagen',
  photoAlt: 'José Luis Cruz Balderas sonriendo, con saco azul, junto a una marina.',
  headline: 'Construyo las herramientas con las que trabajan las finanzas.',
  subline:
    'CFA charterholder, con la acreditación AFM. Trabajo en modelos financieros, automatización de procesos financieros y analítica de carteras de crédito.',
  privacyLine: 'Este sitio cuenta sus visitas sin cookies.',
  labels: {
    status: {
      live: 'Disponible',
      'in-construction': 'En construcción',
      planned: 'Próximamente',
    },
    domains: {
      portfolio: 'Portafolios',
      credit: 'Crédito',
      automation: 'Automatización',
      modeling: 'Modelos',
      education: 'Educación',
    },
    projectLinks: {
      appUrl: 'Abrir la app',
      repo: 'Ver el código',
      excelUrl: 'Descargar el Excel',
      videoUrl: 'Ver el video',
    },
  },
  notFound: {
    title: 'Página no encontrada',
    text: 'Esta página no existe o cambió de lugar.',
    back: { label: 'Volver al inicio', href: '/' },
  },
};
