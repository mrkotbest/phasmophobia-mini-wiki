/* Every page of the site: its path and its markup */

import { gameLanguage, languages } from '../content/languages.js';
import { site } from '../content/site.js';
import { renderPage } from '../src/templates/page.js';

export function renderSite() {
  const versions = languages.map(function ({ code, name }, i) {
    const folder = i ? code + '/' : '';

    return { code, name, folder, address: site.address + folder };
  });
  const original = languages.find(function ({ code }) { return code === gameLanguage; }).texts;
  const originals = { ...original.ghosts, ...original.items };

  return languages.map(function (language, i) {
    const { folder } = versions[i];

    return {
      code: language.code,
      path: folder + 'index.html',
      html: renderPage({ language, versions, originals, root: folder ? '../' : '', site })
    };
  });
}
