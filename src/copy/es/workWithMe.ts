// Página Trabajemos juntos. Sin precios, nombres de clientes, resultados
// prometidos ni plazos.

import { site } from '../../site.config';
import type { WorkWithMe } from '../types';

export const workWithMe: WorkWithMe = {
  meta: {
    title: 'Trabajemos juntos',
    description:
      'Proyectos para fintechs, financieras y equipos de finanzas, donde las finanzas se encuentran con los datos. Ejemplos: modelos financieros, automatización de procesos financieros y analítica de portafolios y de crédito.',
  },
  heading: 'Trabajemos juntos',
  intro:
    'Mi trabajo está donde las finanzas se encuentran con los datos. Ayudo a fintechs, financieras y equipos de finanzas a entender sus números, automatizar sus procesos y decidir con más confianza. Empiezo siempre por tu proceso tal como corre hoy: una herramienta solo ayuda si encaja con la forma en que se toman las decisiones. Abajo van tres ejemplos de proyectos. Si tu caso no se parece a ninguno, cuéntamelo.',
  labels: {
    problem: 'El problema típico',
    deliverable: 'Lo que recibes',
    format: 'Cómo trabajamos',
  },
  areas: [
    {
      id: 'models',
      title: 'Modelos financieros',
      problem:
        'Necesitas un modelo para un plan, un presupuesto o una conversación de financiamiento, y el que tienes es difícil de creer. Hay números tecleados a mano y nadie recuerda de dónde salieron.',
      deliverable:
        'Un modelo en Excel o en Python, por ejemplo uno de tres estados, con los datos y los supuestos a la vista. Puedes cambiar un supuesto y seguir qué se mueve.',
      format: 'En remoto. Recibes el archivo o el código, con una nota corta de fuentes, supuestos y límites.',
    },
    {
      id: 'automation',
      title: 'Automatización de procesos financieros',
      problem:
        'Alguien de tu equipo pasa horas en la misma conciliación, el mismo reporte o el mismo proceso de facturas, cada día o cada mes. Funciona, pero depende de una persona y de una hoja de cálculo frágil.',
      deliverable:
        'El proceso automatizado en Python o en Excel, con los controles de la versión manual ya incluidos. Viene con documentación corta, para que tu equipo lo corra y lo cambie sin mí.',
      format:
        'En remoto. Primero pido ver el proceso hecho a mano. Después lo construyo en pasos que puedes probar con tus propios archivos.',
    },
    {
      id: 'analytics',
      title: 'Analítica de portafolios y de crédito',
      problem:
        'Tu cartera de crédito crece y los totales se ven bien, pero nadie puede decir cómo se está comportando cada cohorte. O la respuesta existe, repartida en consultas y hojas de cálculo que entiende una sola persona.',
      deliverable:
        'Métricas de cartera como morosidad, roll rates y curvas de cosechas (vintage), definidas por escrito y calculadas con tus datos. Pueden vivir en un dashboard que tu equipo abra y cuestione.',
      format:
        'Un proyecto remoto, con un alcance que acordamos primero. Te quedas con el código, las definiciones de las métricas y una nota sobre los datos, los supuestos y lo que queda fuera.',
    },
  ],
  cta: {
    heading: '¿Tienes un problema como alguno de estos?',
    text: 'Escríbeme unas líneas para contármelo. Te contesto por correo y, si ayuda, agendamos una llamada corta.',
    link: { label: 'Escríbeme', href: `mailto:${site.email}` },
  },
};
