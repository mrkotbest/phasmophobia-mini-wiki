/* The smaller sections: the notice without scripts, home, basics, search results, footer */

import { readFileSync } from 'node:fs';
import { attribute, join, link, openPanel } from './html.js';

/* Inside the page the scripts can move its parts */
const ghost = readFileSync(new URL('../assets/icon.svg', import.meta.url), 'utf8');

/* A file preview shows the page without scripts: links stand in for the tabs there */
export function withoutScripts({ page }) {
  return join([
    '<noscript>',
    `<p class="lead">${page.withoutScripts}</p>`,
    '<nav class="contents">',
    ['basics', 'ghosts', 'items', 'cursed'].map(function (name) { return `<a href="#p-${name}">${page.tabs[name]}</a>`; }),
    '</nav>',
    '</noscript>'
  ]);
}

export function homeSection({ page, tab, site }) {
  return join([
    `<section id="p-home" aria-label="${attribute(page.home)}"${tab ? ' hidden' : ''}>`,
    `<button id="mascot" aria-label="${attribute(page.touchGhost)}">${ghost}</button>`,
    `<p class="title">${site.game}</p>`,
    `<p>${page.subtitle}</p>`,
    '<p class="authors">',
    `<span>${page.author}: ${link(site.author.link, site.author.name)}</span>`,
    `<span>${page.coauthor}: ${link(site.coauthor.link, site.coauthor.name)}</span>`,
    '</p>',
    '</section>'
  ]);
}

export function basicsSection({ page, tab }) {
  return join([
    openPanel('basics', tab),
    `<h2>${page.tabs.basics}</h2>`,
    `<p class="lead">${page.basics.lead}</p>`,
    '<ul class="rules">',
    page.basics.rules.map(function ({ title, text }) { return `<li><strong>${title}</strong> ${text}</li>`; }),
    '</ul>',
    '</section>'
  ]);
}

export function searchSection({ page }) {
  return join([
    `<section id="p-search" aria-label="${attribute(page.results.title)}" hidden>`,
    `<h2 id="named-title">${page.results.named}</h2>`,
    '<table class="journal found" id="named-table"></table>',
    '<div class="tiles" id="named"></div>',
    `<h2 class="group" id="mentioned-title">${page.results.mentioned}</h2>`,
    '<table class="journal found" id="mentioned-table"></table>',
    '<div class="tiles" id="mentioned"></div>',
    `<p class="lead" id="nothing">${page.results.nothing}</p>`,
    '</section>'
  ]);
}

export function footer({ page, site }) {
  return join([
    '<footer class="foot">',
    `<div class="wrap">${page.source}: ${link(site.source, new URL(site.source).host)}, ${page.sourceDate}</div>`,
    '</footer>'
  ]);
}
