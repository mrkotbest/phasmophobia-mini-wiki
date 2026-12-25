import * as en from './en/index.js';
import * as ru from './ru/index.js';

/* Every language lies in a folder named by its code, the root of the site leads to the first one */
export const languages = [
  { code: 'ru', name: 'Русский', texts: ru },
  { code: 'en', name: 'English', texts: en }
];

/* The search finds an entry by its name in this language too */
export const gameLanguage = 'en';
