/* Every page of the site: its path and its markup */

import { gameLanguage, languages } from '../content/languages.js';
import { site } from '../content/site.js';
import { folderOf } from '../src/js/address.js';
import { renderPage } from '../src/templates/page.js';
import { renderRedirect } from '../src/templates/redirect.js';
import { folders, scripts } from './files.js';

/* Titles of the pages by tab, the home page has no tab */
function titlesOf(page) {
  const tabs = Object.entries(page.tabs).map(function ([tab, title]) { return [tab, title + ' · ' + site.name]; });

  return { '': site.name, ...Object.fromEntries(tabs) };
}

/* The same tab in every language */
function versionsOf(tab) {
  return languages.map(function ({ code, name }) {
    const folder = folderOf({ language: code, page: tab });

    return { code, name, folder, address: site.address + folder };
  });
}

export function renderSite() {
  const original = languages.find(function ({ code }) { return code === gameLanguage; }).texts;
  const originals = { ...original.ghosts, ...original.items };

  return languages.flatMap(function (language) {
    const { code, texts } = language;
    const titles = titlesOf(texts.page);

    return Object.keys(titles).map(function (tab) {
      const root = tab ? '../../' : '../';

      return {
        code,
        tab,
        path: folderOf({ language: code, page: tab }) + 'index.html',
        html: renderPage({ language, tab, titles, versions: versionsOf(tab), originals, root, folders, scripts, site })
      };
    });
  });
}

export function renderEntrance() {
  const [language] = languages;
  const [version] = versionsOf('');

  return { path: 'index.html', html: renderRedirect({ language, version, folders, site }) };
}
