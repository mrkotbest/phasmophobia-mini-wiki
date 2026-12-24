/* Catalog: dossiers leave the page, tiles take their place */

import { byId, all, make } from './dom.js';
import { plain } from './text.js';

export function createCatalog() {
  const cards = new Map();
  const ghosts = [];
  const columns = all('#view-table th[data-e]').map(function (head) { return head.dataset.e; });

  function readText(card) {
    const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
    const parts = [];
    while (walker.nextNode()) {
      if (!walker.currentNode.parentElement.closest('.sound, .photo, h3'))
        parts.push(walker.currentNode.data);
    }

    return parts.join(' ').replace(/\s+/g, ' ').replace(/ ([.,:;!?»”)])/g, '$1').trim();
  }

  /* The orb of the Mimic is not its evidence, yet the player sees it and marks it */
  function readEvidence(card) {
    return all('.stamps li', card).map(function (stamp) {
      return { id: stamp.dataset.e, name: stamp.textContent, always: stamp.matches('.always'), fake: stamp.matches('.fake') };
    });
  }

  function readCard(card, panel) {
    const name = card.querySelector('h3').textContent;
    const original = card.dataset.original ?? '';
    const purpose = card.querySelector('.purpose span')?.textContent ?? '';
    const text = readText(card);

    return {
      id: card.id,
      card,
      panel,
      name,
      original,
      label: card.dataset.label,
      image: card.querySelector('.photo img')?.getAttribute('src'),
      purpose: purpose.charAt(0).toUpperCase() + purpose.slice(1),
      text,
      searchTitle: plain(name + ' ' + original),
      searchText: plain(text),
      isGhost: panel.id === 'p-ghosts',
      hunt: card.dataset.hunt ?? '',
      evidence: readEvidence(card)
    };
  }

  function makeMarks(entry) {
    return entry.evidence.filter(function (item) { return !item.fake; }).map(function (item) {
      const mark = make('span', 'ev', (item.always ? '★ ' : '') + item.name);
      mark.dataset.e = item.id;

      return mark;
    });
  }

  function makeRow(entry) {
    const row = make('tr');
    const name = make('th');
    const link = make('a', '', entry.name);
    const marks = makeMarks(entry);
    link.href = '#' + entry.id;
    name.scope = 'row';
    name.append(link);
    row.dataset.id = entry.id;
    row.append(name);
    for (const column of columns) {
      const cell = make('td');
      cell.append(...marks.filter(function (mark) { return mark.dataset.e === column; }));
      row.append(cell);
    }
    row.append(make('td', '', entry.hunt));

    return row;
  }

  function makePicture(entry) {
    const picture = make('span', 'pic', entry.image ? '' : entry.name[0]);
    if (!entry.image)
      return picture;

    const image = make('img');
    image.loading = 'lazy';
    image.decoding = 'async';
    image.alt = '';
    image.src = entry.image;
    picture.append(image);

    return picture;
  }

  function makeTile(entry, excerpt) {
    const tile = make('button', entry.isGhost ? 'tile' : 'tile thing');
    const info = make('span');
    const meta = make('span', 'meta');
    if (excerpt)
      meta.append(...excerpt);
    else if (entry.isGhost)
      meta.append(...makeMarks(entry).flatMap(function (mark) { return [mark, ' ']; }));
    else
      meta.textContent = entry.purpose;
    info.append(make('b', '', entry.name));
    if (entry.original)
      info.append(make('small', '', entry.original));
    info.append(meta);
    tile.append(makePicture(entry), info);
    tile.dataset.id = entry.id;

    return tile;
  }

  for (const panel of all('[role=tabpanel]')) {
    let grid = null;
    for (const card of all('.card', panel)) {
      const entry = readCard(card, panel);
      if (!card.previousElementSibling?.classList.contains('tiles')) {
        grid = make('div', 'tiles');
        card.before(grid);
      }
      entry.tile = makeTile(entry);
      grid.append(entry.tile);
      card.remove();
      cards.set(entry.id, entry);
      if (entry.isGhost) {
        entry.row = makeRow(entry);
        byId('ghost-rows').append(entry.row);
        ghosts.push(entry);
      }
    }
  }
  byId('view-cards').append(byId('p-ghosts').querySelector(':scope > .tiles'));

  return { cards, ghosts, makeTile, makeMarks };
}
