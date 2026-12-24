import { attribute, join } from './html.js';
import { icons } from './icons.js';

function languageLinks({ language, root, versions }) {
  return versions.filter(function ({ code }) { return code !== language.code; }).map(function ({ code, name, folder }) {
    return `<a href="${root + folder}" hreflang="${code}" lang="${code}" aria-label="${name}" title="${name}">${code.toUpperCase()}</a>`;
  });
}

export function header(context) {
  const { page, root } = context;

  return join([
    '<header class="top">',
    '<div class="wrap">',
    '<h1 class="brand">',
    `<button id="home" title="${attribute(page.toHome)}">`,
    `<img id="logo" src="${root}assets/icon.svg" alt="" width="34" height="34">`,
    'Phasmophobia',
    '</button>',
    '</h1>',
    `<div class="tabs" role="tablist" aria-label="${attribute(page.sections)}">`,
    Object.entries(page.tabs).map(function ([name, title]) { return `<button role="tab" id="t-${name}" aria-controls="p-${name}">${title}</button>`; }),
    '</div>',
    `<input class="search" id="search" type="search" placeholder="${attribute(page.search)}" aria-label="${attribute(page.searchLabel)}" title="${attribute(page.searchHint)}" autocomplete="off">`,
    `<button class="icon-button" id="darken" aria-pressed="false" aria-label="${attribute(page.flashlight)}" title="${attribute(page.flashlight)}">${icons.flashlight}</button>`,
    `<nav class="languages" aria-label="${attribute(page.language)}">`,
    languageLinks(context),
    '</nav>',
    '</div>',
    '</header>'
  ]);
}
