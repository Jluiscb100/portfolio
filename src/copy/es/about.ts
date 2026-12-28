// Sobre mí. Los hechos de carrera vienen solo del perfil público de LinkedIn.
// Las recomendaciones se quedan en inglés, salvo la escrita en español.

import { site, type Lang } from '../../site.config';
import { credentials, englishQuotes, monthYear, recommenders, skillTools } from '../shared';
import type { About, Testimonial } from '../types';

const recommendation = (
  key: keyof typeof recommenders,
  quote: string[],
  relationship: string,
  lang: Lang = 'en',
): Testimonial => {
  const { month, ...person } = recommenders[key];
  return { ...person, date: monthYear(month, 'es'), quote, lang, relationship };
};

export const about: About = {
  meta: {
    title: 'Sobre mí',
    description:
      'CFA charterholder. Trabajo en analítica de carteras de crédito, modelos financieros y automatización de finanzas. Mi historia, habilidades, formación y CV.',
  },
  heading: 'Sobre mí',
  lead: 'Soy CFA charterholder, con la acreditación Advanced Financial Modeler (AFM). Mi trabajo está donde las finanzas se encuentran con los datos: modelos financieros, analítica de carteras de crédito y automatización para equipos de fintech, pagos y crédito.',
  story: {
    heading: 'Mi historia',
    paragraphs: [
      'Me gustan los problemas que todavía no tienen solución. Antes de construirla, quiero entender el proceso desde adentro: quién decide qué, y con qué números.',
      'En 2019 entré a PrimeiroPay como intern de finanzas, cuando la empresa empezaba a operar en México. Mi trabajo era cuadrar las transacciones de cada día contra los archivos del banco. Después automaticé esa conciliación con Excel y VBA, y el tiempo de proceso bajó 75%.',
      'En 2021 dLocal adquirió el negocio de PrimeiroPay. Ahí fui analista de operaciones y el contacto principal de operaciones para Argentina, Colombia y Ecuador. En 2022 pasé a un equipo nuevo de Business Optimization, de dos personas. En tres meses, con modelado de costos, mejoramos en un 15% los márgenes de procesamiento del portafolio de comercios que optimizamos.',
      'De 2022 a 2024 hice un diplomado de dos años en Vancouver, mientras preparaba los exámenes del CFA. Allá también trabajé en contabilidad: como bookkeeper en EnWave y en cuentas por pagar en B2Gold. Obtuve el CFA charter en 2025.',
      'En Nubank fui business analyst en portfolio analytics, y el único perfil financiero en un equipo de ingenieros. Diseñé métricas de riesgo de crédito para un dashboard nuevo, que cubría productos de crédito de Brasil y después se extendió a México. También automaticé reportes mensuales de monitoreo de crédito para los equipos de lending.',
      'Desde agosto de 2026 trabajo por mi cuenta en modelos financieros, analítica de carteras de crédito y automatización de finanzas. En diciembre de 2026 obtuve la acreditación Advanced Financial Modeler (AFM). Ahora me preparo para el Chartered Alternative Investment Analyst (CAIA). He incorporado la IA a mi manera de trabajar. Antes programaba yo mismo mis herramientas; hoy las construyo con el apoyo de agentes de IA en Claude Code. La lógica financiera y la estructura del proyecto las sigo poniendo yo, porque una herramienta es tan buena como la lógica que tiene detrás. Los proyectos de este sitio son donde ese trabajo va tomando forma.',
    ],
    link: { label: 'Ver los proyectos', href: '/projects/' },
  },
  skills: {
    heading: 'Habilidades',
    intro: 'Los temas y las herramientas con los que trabajo. Los proyectos muestran cómo.',
    groups: [
      {
        label: 'Finanzas',
        tools: [],
        items: [
          'Modelado financiero',
          'Modelos de tres estados',
          'Riesgo de crédito',
          'Análisis de cosechas (vintage)',
          'Análisis de cohortes',
          'Optimización de portafolios',
          'Valuación',
          'Pronósticos',
        ],
      },
      {
        label: 'Datos y herramientas',
        tools: skillTools,
        items: ['Claude Code', 'Git', 'GitHub', 'ETL', 'Visualización de datos'],
      },
      {
        label: 'Pagos y operaciones financieras',
        tools: [],
        items: [
          'Procesamiento de pagos',
          'Adquirencia',
          'Pagos transfronterizos',
          'Contracargos',
          'Conciliación',
          'Cuentas por pagar',
          'QuickBooks',
          'Sage X3',
        ],
      },
    ],
  },
  languages: {
    heading: 'Idiomas',
    items: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Dominio profesional' },
      { name: 'Francés', level: 'Nivel profesional (DELF B2)' },
      { name: 'Portugués', level: 'Intermedio' },
    ],
  },
  education: {
    heading: 'Formación',
    items: [
      {
        school: 'Universidad Iberoamericana',
        degree: 'Licenciatura en Finanzas',
        years: '2016 a 2021',
        note: 'Beca completa de colegiatura. Promedio: 9.2/10.',
      },
      {
        school: 'ILAC International College',
        degree: 'Diplomado en Ventas y Mercadotecnia',
        years: '2022 a 2024',
        note: 'Diplomado de dos años en Vancouver, cursado mientras preparaba los exámenes del CFA.',
      },
      {
        school: 'Nueva Escuela Tecnológica',
        degree: 'Técnico en Informática de Gestión',
        years: '2013 a 2016',
        note: 'Programación, bases de datos y diseño web.',
      },
    ],
  },
  credentials: {
    heading: 'Credenciales',
    verifyLabel: 'Verificar',
    items: [
      {
        ...credentials.cfa,
        date: monthYear(credentials.cfa.month, 'es'),
        imageAlt: 'Insignia digital del CFA Institute: CFA Charterholder.',
      },
      {
        ...credentials.afm,
        date: monthYear(credentials.afm.month, 'es'),
        imageAlt: 'Insignia digital del Financial Modeling Institute: Advanced Financial Modeler (AFM).',
      },
      { ...credentials.delf, date: monthYear(credentials.delf.month, 'es') },
      {
        ...credentials.google,
        date: monthYear(credentials.google.month, 'es'),
        imageAlt: 'Insignia digital de Google: Advanced Data Analytics Certificate.',
      },
      {
        ...credentials.mckinsey,
        date: monthYear(credentials.mckinsey.month, 'es'),
        imageAlt: 'Insignia digital de McKinsey.org: Forward.',
      },
      { ...credentials.pliul, date: monthYear(credentials.pliul.month, 'es') },
    ],
  },
  honors: {
    heading: 'Reconocimientos',
    items: [
      {
        name: 'Primer lugar general',
        issuer: 'Talavera Valley Hackathon',
        date: monthYear('2026-11', 'es'),
        note: 'Codiseñé un proyecto de WealthTech enfocado en el retiro que ganó el primer lugar general entre 29 equipos. Lo eligió un jurado que incluía al VP de Venture Capital de Fondo de Fondos y al Head of Equities de una de las afores grandes de México.',
      },
    ],
  },
  testimonials: {
    heading: 'Lo que dicen mis colegas',
    note: 'Recomendaciones de mi perfil de LinkedIn.',
    profileLabel: 'Perfil de LinkedIn',
    source: { label: 'Leerlas en LinkedIn', href: site.links.linkedin },
    items: [
      recommendation('fernando', englishQuotes.fernando, 'Mismo equipo'),
      recommendation('laura', englishQuotes.laura, 'Colega senior'),
      recommendation('agustin', englishQuotes.agustin, 'Jefe directo'),
      recommendation(
        'anaLaura',
        [
          'Durante 4 años, tuve la grata experiencia de trabajar con José Luis, así como de aprender de él.',
          'Tiene grandes habilidades en programación, análisis de información para la resolución de cualquier tema. El trabajo en equipo es grato, ya que transmite de excelente forma sus conocimientos de forma dinámica.',
        ],
        'Mismo equipo',
        'es',
      ),
    ],
  },
  cv: {
    heading: 'CV',
    text: '¿Prefieres un documento? Aquí está mi CV en PDF, en inglés.',
    link: { label: 'Descargar CV (en inglés)', href: site.cv.path, download: site.cv.saveAs },
  },
};
