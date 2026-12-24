/* A dossier of a ghost or an item */

import { attribute, join, media } from './html.js';

function photo(facts, name) {
  if (!facts.photo)
    return `<figure class="photo"><span>${name[0]}</span></figure>`;

  return `<figure class="photo"><img loading="lazy" src="${attribute(media(facts.photo, 320))}" alt="${attribute(name)}"></figure>`;
}

function list(tag, lines) {
  return join([`<${tag}>`, lines.map(function (line) { return `<li>${line}</li>`; }), `</${tag}>`]);
}

function block(name, title, body) {
  return join([`<div class="block" data-block="${name}">`, `<h4>${title}</h4>`, body, '</div>']);
}

function row(tag, cells) {
  return `<tr>${cells.map(function (cell) { return `<${tag}>${cell}</${tag}>`; }).join('')}</tr>`;
}

function table({ head, rows }) {
  return join([
    '<div class="scroll">',
    '<table>',
    `<thead>${row('th', head)}</thead>`,
    '<tbody>',
    rows.map(function (cells) { return row('td', cells); }),
    '</tbody>',
    '</table>',
    '</div>'
  ]);
}

/* Many similar sounds share one name and are told apart by number */
function playButton(file, tracks, index) {
  const isNumbered = typeof tracks === 'string';
  const label = isNumbered ? ` aria-label="${attribute(tracks)} ${index + 1}"` : '';

  return `<button class="play"${label} data-src="${attribute(media(file))}">${isNumbered ? index + 1 : tracks[index]}</button>`;
}

function sound(files, { title, tracks }) {
  return join([
    '<div class="sound">',
    `<strong>${title}:</strong>`,
    files.map(function (file, i) { return playButton(file, tracks, i); }),
    '</div>'
  ]);
}

function sounds(facts, texts) {
  return (facts.sounds ?? []).map(function (files, i) { return sound(files, texts.sounds[i]); });
}

function cards(facts, texts) {
  if (!facts.cards)
    return '';

  return join([
    '<ul class="tarot">',
    facts.cards.map(function ({ picture, chance }, i) {
      const { name, effect } = texts.cards[i];

      return `<li><img loading="lazy" src="${attribute(media(picture, 240))}" alt=""><div><strong>${name}</strong> <span>${chance}%</span></div><p>${effect}</p></li>`;
    }),
    '</ul>'
  ]);
}

function notes(texts, titles) {
  return Object.entries(texts.notes ?? {}).map(function ([name, text]) { return `<div class="note"><p><strong>${titles[name]}:</strong> ${text}</p></div>`; });
}

function article(facts, texts, kind, { page, originals }, attributes, summary, body) {
  const original = originals[facts.id].name;
  const isTranslated = original !== texts.name;

  return join([
    `<article class="card${kind === 'ghost' ? '' : ' item'}" id="${facts.id}" data-label="${attribute(isTranslated ? original : page.dossier.kinds[kind])}"${isTranslated ? ` data-original="${attribute(original)}"` : ''}${attributes}>`,
    '<div class="file">',
    photo(facts, texts.name),
    '<div>',
    `<h3>${texts.name}</h3>`,
    summary,
    '</div>',
    '</div>',
    body,
    notes(texts, page.dossier.notes),
    '</article>'
  ]);
}

function stamp(name, facts, page) {
  const always = name === facts.always ? ` class="always" title="${attribute(page.dossier.always)}"` : '';

  return `<li${always} data-e="${name}">${page.evidence[name]}</li>`;
}

function stamps(facts, page) {
  return join([
    `<ul class="stamps" aria-label="${attribute(page.ghosts.evidence)}">`,
    facts.evidence.map(function (name) { return stamp(name, facts, page); }),
    facts.fake ? `<li class="fake" data-e="${facts.fake}">${page.dossier.fake}</li>` : '',
    '</ul>'
  ]);
}

function threshold(facts, texts, page) {
  const marks = facts.sanity.map(function (percent) { return `<i style="width:${percent}%"></i>`; });

  return join([
    '<div class="meter">',
    marks.length ? `<div class="meter-bar" aria-hidden="true">${marks.join('')}</div>` : '',
    `<p><strong>${page.dossier.hunt}:</strong> ${texts.huntDetails}</p>`,
    '</div>'
  ]);
}

export function ghostArticle(facts, texts, context) {
  const { page } = context;
  const summary = [stamps(facts, page), threshold(facts, texts, page)];
  const body = [
    '<div class="cols">',
    block('traits', page.dossier.traits, list('ul', texts.traits)),
    block('signs', page.dossier.signs, list('ul', texts.signs)),
    '</div>',
    texts.table ? table(texts.table) : '',
    sounds(facts, texts)
  ];

  return article(facts, texts, 'ghost', context, ` data-hunt="${attribute(texts.hunt)}"`, summary, body);
}

/* Steps are numbered, tips are not */
function usage(texts, page) {
  if (texts.usage)
    return block('usage', page.dossier.usage, list('ol', texts.usage));

  return texts.tips ? block('usage', page.dossier.usage, list('ul', texts.tips)) : '';
}

export function itemArticle(facts, texts, context) {
  const { page } = context;
  const summary = [
    `<p class="purpose"><strong>${page.dossier.purpose}:</strong> <span>${texts.purpose}</span></p>`,
    texts.price ? `<p><strong>${page.dossier.price}:</strong> ${texts.price}</p>` : ''
  ];
  const body = [
    usage(texts, page),
    sounds(facts, texts),
    cards(facts, texts),
    texts.table ? table(texts.table) : ''
  ];

  return article(facts, texts, facts.group === 'cursed' ? 'cursed' : 'item', context, '', summary, body);
}
