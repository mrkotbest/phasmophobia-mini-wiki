import { evidence } from '../../content/evidence.js';
import { ghostArticle } from './article.js';
import { attribute, join, openPanel } from './html.js';
import { ghostRow, tiles } from './tiles.js';

function views(page) {
  return join([
    `<div class="seg views" role="group" aria-label="${attribute(page.views.title)}">`,
    ['tiles', 'table', 'compare'].map(function (name, i) { return `<button data-view="view-${name}" aria-pressed="${i === 0}">${page.views[name]}</button>`; }),
    '</div>'
  ]);
}

function filter(page) {
  return join([
    '<div id="evidence">',
    `<div class="filters" role="group" aria-label="${attribute(page.ghosts.evidence)}">`,
    evidence.map(function (name) { return `<button data-e="${name}" data-state="">${page.evidence[name]}</button>`; }),
    `<button class="plain" id="reset" disabled>${page.ghosts.reset}</button>`,
    '</div>',
    '<p class="status" id="count" aria-live="polite"></p>',
    '</div>'
  ]);
}

function table(ghosts, page) {
  return join([
    '<div id="view-table" hidden>',
    '<table class="journal">',
    '<thead>',
    '<tr>',
    `<th scope="col">${page.ghosts.ghost}</th>`,
    evidence.map(function (name) { return `<th scope="col" data-e="${name}">${page.evidence[name]}</th>`; }),
    `<th scope="col">${page.ghosts.threshold}</th>`,
    '</tr>',
    '</thead>',
    '<tbody>',
    ghosts.map(function (ghost) { return ghostRow(ghost, page); }),
    '</tbody>',
    '</table>',
    '</div>'
  ]);
}

function comparison(page) {
  return join([
    '<div id="view-compare" hidden>',
    `<p class="hint">${page.ghosts.compareHint}</p>`,
    '<div class="versus" id="versus">',
    `<div class="head"><select id="left" aria-label="${attribute(page.ghosts.first)}" autocomplete="off"></select></div>`,
    `<div class="head"><select id="right" aria-label="${attribute(page.ghosts.second)}" autocomplete="off"></select></div>`,
    '</div>',
    '</div>'
  ]);
}

export function ghostsSection(ghosts, context) {
  const { page, tab } = context;

  return join([
    openPanel('ghosts', tab),
    `<noscript><h2>${page.tabs.ghosts}</h2></noscript>`,
    '<div class="tools">',
    `<h2 id="ghosts-title">${page.ghosts.evidence}</h2>`,
    views(page),
    '</div>',
    filter(page),
    `<div id="view-tiles">${tiles(ghosts, page)}</div>`,
    table(ghosts, page),
    comparison(page),
    `<p class="key" id="key">${page.ghosts.key}</p>`,
    ghosts.map(function ({ facts, texts }) { return ghostArticle(facts, texts, context); }),
    '</section>'
  ]);
}
