// What the two languages share, written once: facts, photos, links and the
// helpers that format them.

import type { Lang } from '../site.config';

/** "2026-12" as "Dec 2026" or "dic 2026". */
export function monthYear(month: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-MX' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01`));
}

// "https://www.linkedin.com/in/name/" reads better as "linkedin.com/in/name".
export const withoutScheme = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

const photo = (file: string, name: string) => ({
  path: `/images/testimonials/${file}.jpg`,
  width: 400,
  height: 400,
  alt: name,
});

// The maintainer's four recommenders. Names, roles and links as he gave them; the
// roles stay as they are on their profiles, in both languages.
// A `...Lang` field is the language a text is written in, for its `lang`
// attribute. Brand names carry none.
export const recommenders = {
  fernando: {
    name: 'Fernando Garcia',
    role: 'VP Product, Cross-Border Payments',
    roleLang: 'en' as const,
    month: '2024-05',
    photo: photo('fernando-garcia', 'Fernando Garcia'),
    profileUrl: 'https://www.linkedin.com/in/fernandogogarcia/',
  },
  laura: {
    name: 'Laura Smart',
    role: 'Corporate Controller, EnWave',
    roleLang: 'en' as const,
    month: '2024-05',
    photo: photo('laura-smart', 'Laura Smart'),
    profileUrl: 'https://www.linkedin.com/in/laurasmart/',
  },
  agustin: {
    name: 'Agustin Gandara',
    role: 'Business Optimization Manager, dLocal',
    roleLang: 'en' as const,
    month: '2023-03',
    photo: photo('agustin-gandara', 'Agustin Gandara'),
    profileUrl: 'https://www.linkedin.com/in/agustingandara/',
  },
  anaLaura: {
    name: 'Ana Laura Martínez',
    role: 'Regional Business Assurance Lead',
    roleLang: 'en' as const,
    month: '2023-04',
    photo: photo('ana-laura-martinez', 'Ana Laura Martínez'),
    profileUrl: 'https://www.linkedin.com/in/ana-laura-mart%C3%ADnez-57881420a/',
  },
} as const;

// The three quotes written in English, shown as they are on both pages.
export const englishQuotes = {
  fernando: [
    'José is an absolute beast! He has a great knowledge in finance and also in programming and data. This makes him an incredible asset to any team. Also, he is great to work with - team player, really tries to find good solutions that really bring value and, last but not less important, is a great guy.',
  ],
  laura: [
    'Luis is extremely capable contractor who was able to pick up and learn his responsibilities and duties quickly with minimal errors. He is a team player willing to join and jump in whenever needed and would be an asset to any team.',
  ],
  agustin: [
    'Jose is a professional with a solid and complete academic preparation. […] His passion for finance and his willingness to dedicate himself fully to that discipline is evident.',
  ],
};

// The six of the About page, in order: the CFA charter, the AFM, then the rest.
// Credential names and issuers are not translated; the badge alt texts live in
// each language. DELF B2 and PLIUL have no digital badge.
export const credentials = {
  cfa: {
    name: 'Chartered Financial Analyst (CFA Charter)',
    nameLang: 'en' as const,
    issuer: 'CFA Institute',
    issuerLang: 'en' as const,
    month: '2025-05',
    image: '/images/credentials/cfa-charter.png',
    verifyUrl: 'https://credentials.cfainstitute.org/83c5fe4c-7161-4389-93cc-166b87c34c83#acc.45ckjYie',
  },
  afm: {
    name: 'Advanced Financial Modeler (AFM)',
    nameLang: 'en' as const,
    issuer: 'Financial Modeling Institute',
    issuerLang: 'en' as const,
    month: '2026-12',
    image: '/images/credentials/afm.png',
    verifyUrl: 'https://credential.fminstitute.com/76204a9b-4d86-4047-80d8-3033322bdb0f#acc.fVqYpHrl',
  },
  delf: {
    name: 'DELF B2 (French)',
    nameLang: 'en' as const,
    issuer: 'France Éducation international',
    issuerLang: 'fr' as const,
    month: '2026-10',
  },
  google: {
    name: 'Google Advanced Data Analytics Professional Certificate',
    nameLang: 'en' as const,
    issuer: 'Google',
    month: '2025-12',
    image: '/images/credentials/google-advanced-data-analytics.png',
    verifyUrl: 'https://www.credly.com/badges/677f85d8-44ec-4fad-ac6c-d4336903c3a3/public_url',
  },
  mckinsey: {
    name: 'McKinsey.org Forward Program',
    nameLang: 'en' as const,
    issuer: 'McKinsey & Company',
    month: '2025-07',
    image: '/images/credentials/mckinsey-forward.png',
    verifyUrl: 'https://www.credly.com/badges/70308c4a-721b-4fb0-b2fd-5d3c076b48b1/public_url',
  },
  pliul: {
    name: 'Diplomado en Liderazgo Ignaciano Universitario Latinoamericano (PLIUL)',
    nameLang: 'es' as const,
    issuer: 'AUSJAL',
    month: '2020-12',
  },
};

// The skills that are tools with an icon.
export const skillTools = [
  'python',
  'sql',
  'excel',
  'vba',
  'streamlit',
  'scala',
  'spark',
  'databricks',
  'looker',
  'powerbi',
] as const;
