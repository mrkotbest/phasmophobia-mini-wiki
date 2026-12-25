import * as en from './en/index.js';
import * as ru from './ru/index.js';

/* The first language opens at the root of the site, the others in a folder named by their code */
export const languages = [
  { code: 'ru', name: 'Русский', texts: ru },
  { code: 'en', name: 'English', texts: en }
];

/* The search finds an entry by its name in this language too */
export const gameLanguage = 'en';
