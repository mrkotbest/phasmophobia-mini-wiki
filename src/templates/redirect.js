/* The root of the site leads to the first language */

import { join } from './html.js';
import { preview } from './preview.js';

export function renderRedirect({ language, version, folders, site }) {
  const { description } = language.texts.page;

  return join([
    '<!DOCTYPE html>',
    `<html lang="${language.code}">`,
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="color-scheme" content="dark">',
    `<title>${site.name}</title>`,
    `<meta http-equiv="refresh" content="0; url=${version.folder}">`,
    preview({ title: site.name, description, address: version.address, folders, site }),
    '</head>',
    '<body>',
    `<a href="${version.folder}">${site.name}</a>`,
    '</body>',
    '</html>'
  ]) + '\n';
}
