/* What stands for a dossier in a list: a tile or a row of the table */

import { evidence } from '../../content/evidence.js';
import { join, picture } from './html.js';

function mark(name, { always }, page) {
  return `<span class="ev" data-e="${name}">${name === always ? '★ ' : ''}${page.evidence[name]}</span>`;
}

/* A tile is a button, so links in a purpose lose their tags */
function describe({ purpose }) {
  const text = purpose.replace(/<[^>]+>/g, '');

  return text.charAt(0).toUpperCase() + text.slice(1);
}

function tile({ facts, texts }, page) {
  const meta = facts.evidence ? facts.evidence.map(function (name) { return mark(name, facts, page); }).join(' ') : describe(texts);

  return `<button class="tile${facts.evidence ? '' : ' item'}" data-id="${facts.id}"><span class="pic">${facts.photo ? picture(facts.photo, '') : texts.name[0]}</span><span><b>${texts.name}</b><span class="meta">${meta}</span></span></button>`;
}

export function tiles(entries, page) {
  return join(['<div class="tiles">', entries.map(function (entry) { return tile(entry, page); }), '</div>']);
}

export function ghostRow({ facts, texts }, page) {
  const cells = evidence.map(function (name) { return `<td>${facts.evidence.includes(name) ? mark(name, facts, page) : ''}</td>`; });

  return `<tr data-id="${facts.id}"><th scope="row"><a href="#${facts.id}">${texts.name}</a></th>${cells.join('')}<td>${texts.hunt}</td></tr>`;
}
