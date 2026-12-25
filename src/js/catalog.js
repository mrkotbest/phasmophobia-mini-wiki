/* Catalog: what every dossier says and what stands for it in the lists */

import { all } from './dom.js';
import { plain } from './text.js';

export function createCatalog() {
  const tiles = mapById('main .tile');
  const rows = mapById('#view-table tbody tr');
  const cards = new Map();

  function mapById(selector) {
    return new Map(all(selector).map(function (element) { return [element.dataset.id, element]; }));
  }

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
    return all('.stamps li', card).map(function (stamp) { return { id: stamp.dataset.e, fake: stamp.matches('.fake') }; });
  }

  function readCard(card, panel) {
    const { id } = card;
    const name = card.querySelector('h3').textContent;
    const text = readText(card);
    const row = rows.get(id);

    return {
      id,
      card,
      panel,
      name,
      row,
      tile: tiles.get(id),
      label: card.dataset.label,
      text,
      searchTitle: plain(name + ' ' + card.dataset.original),
      searchText: plain(text),
      hunt: row?.lastElementChild.textContent,
      evidence: readEvidence(card)
    };
  }

  for (const panel of all('[role=tabpanel]')) {
    for (const card of all('.card', panel)) {
      cards.set(card.id, readCard(card, panel));
    }
  }

  return { cards, ghosts: [...cards.values()].filter(function ({ row }) { return row; }) };
}
