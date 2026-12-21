// The page copy of one language: getCopy(lang).

import { site, type Lang } from '../site.config';
import { about as aboutEn } from './en/about';
import { articles as articlesEn } from './en/articles';
import { common as commonEn } from './en/common';
import { contact as contactEn } from './en/contact';
import { games as gamesEn } from './en/games';
import { home as homeEn } from './en/home';
import { projects as projectsEn } from './en/projects';
import { workWithMe as workWithMeEn } from './en/workWithMe';
import { about as aboutEs } from './es/about';
import { articles as articlesEs } from './es/articles';
import { common as commonEs } from './es/common';
import { contact as contactEs } from './es/contact';
import { games as gamesEs } from './es/games';
import { home as homeEs } from './es/home';
import { projects as projectsEs } from './es/projects';
import { workWithMe as workWithMeEs } from './es/workWithMe';
import type { Copy } from './types';

export type * from './types';

const copy: Record<Lang, Copy> = {
  en: {
    common: commonEn,
    home: homeEn,
    projects: projectsEn,
    articles: articlesEn,
    about: aboutEn,
    workWithMe: workWithMeEn,
    contact: contactEn,
    games: gamesEn,
  },
  es: {
    common: commonEs,
    home: homeEs,
    projects: projectsEs,
    articles: articlesEs,
    about: aboutEs,
    workWithMe: workWithMeEs,
    contact: contactEs,
    games: gamesEs,
  },
};

export function getCopy(lang: Lang): Copy {
  return copy[lang];
}

/** Alt text of the social preview image of a language. */
export function socialImageAlt(lang: Lang): string {
  return `${site.name}. ${copy[lang].common.headline}`;
}
