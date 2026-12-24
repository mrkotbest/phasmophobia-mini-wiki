import { attribute, join } from './html.js';
import { icons } from './icons.js';

export function dialog({ page }) {
  const close = attribute(page.dossier.close);

  return join([
    `<dialog id="dossier" aria-label="${attribute(page.dossier.title)}">`,
    '<div class="bar">',
    '<span id="label"></span>',
    '<div class="pager">',
    `<button class="icon-button" id="prev">${icons.previous}</button>`,
    '<span id="place"></span>',
    `<button class="icon-button" id="next">${icons.next}</button>`,
    '</div>',
    `<button class="icon-button" id="close" aria-label="${close}" title="${close}">${icons.close}</button>`,
    '</div>',
    '<div id="slot" tabindex="-1" autofocus></div>',
    '</dialog>'
  ]);
}
