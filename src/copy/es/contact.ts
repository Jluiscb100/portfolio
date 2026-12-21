// Página de contacto. Sin teléfono y sin formulario.

import { site } from '../../site.config';
import { withoutScheme } from '../shared';
import type { Contact } from '../types';

export const contact: Contact = {
  meta: {
    title: 'Contacto',
    description: 'Escríbele a Luis Cruz, CFA, AFM, sobre un puesto o un proyecto. Correo, LinkedIn y GitHub.',
  },
  heading: 'Contacto',
  paragraphs: [
    'Escríbeme por correo, es la forma más directa de contactarme. Cuéntame del puesto o del proyecto que tienes en mente y te respondo.',
    'Trabajo de forma remota y con gusto platico con equipos de Latinoamérica, Canadá, Estados Unidos y Europa.',
  ],
  channels: [
    { id: 'email', label: 'Correo', text: site.email, href: `mailto:${site.email}` },
    { id: 'linkedin', label: 'LinkedIn', text: withoutScheme(site.links.linkedin), href: site.links.linkedin },
    { id: 'github', label: 'GitHub', text: withoutScheme(site.links.github), href: site.links.github },
  ],
};
