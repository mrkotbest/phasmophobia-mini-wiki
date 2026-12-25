/* Search: matches in names first, then in texts */

import { messages } from './data.js';
import { byId, hasModifier, make } from './dom.js';
import { plain } from './text.js';

export function createSearch(catalog, pages, dossier) {
  const input = byId('search');
  const page = byId('p-search');
  const tableHead = byId('view-table').querySelector('thead');

  function makeExcerpt(entry, word) {
    const at = entry.searchText.indexOf(word);
    const end = at + word.length;
    const from = at < 25 ? 0 : entry.text.lastIndexOf(' ', at - 15) + 1;
    const before = (from ? '…' : '') + entry.text.slice(from, at);
    const after = entry.text.slice(end, end + 60) + (end + 60 < entry.text.length ? '…' : '');

    return [before, make('mark', '', entry.text.slice(at, end)), after];
  }

  /* The filter may have hidden the original, and an excerpt takes the place of its details */
  function copy(original, details, excerpt) {
    const element = original.cloneNode(true);
    element.hidden = false;
    if (excerpt)
      element.querySelector(details).replaceChildren(...excerpt);

    return element;
  }

  function fillTable(table, rows, lastColumn) {
    table.replaceChildren();
    if (!rows.length)
      return;

    const head = tableHead.cloneNode(true);
    const body = make('tbody');
    head.querySelector('th:last-child').textContent = lastColumn;
    body.append(...rows);
    table.append(head, body);
  }

  /* Ghosts come in the view chosen on their tab */
  function showFound(name, found, lastColumn) {
    const asTable = pages.current.id === 'p-ghosts' && !byId('view-table').hidden;
    const inTable = found.filter(function ({ entry }) { return asTable && entry.row; });
    const inTiles = found.filter(function (match) { return !inTable.includes(match); });
    byId(name + '-title').hidden = !found.length;
    byId(name).replaceChildren(...inTiles.map(function ({ entry, excerpt }) { return copy(entry.tile, '.meta', excerpt); }));
    fillTable(byId(name + '-table'), inTable.map(function ({ entry, excerpt }) { return copy(entry.row, 'td:last-child', excerpt); }), lastColumn);
  }

  function find() {
    const query = plain(input.value.trim());
    if (!query) {
      if (pages.shown === page)
        pages.open(pages.current);

      return;
    }

    const words = query.split(/\s+/);
    const named = [];
    const mentioned = [];
    for (const entry of catalog.cards.values()) {
      const missing = words.filter(function (word) { return !entry.searchTitle.includes(word); });
      if (!missing.length)
        named.push({ entry });
      else if (query.length > 1 && missing.every(function (word) { return entry.searchText.includes(word); }))
        mentioned.push({ entry, excerpt: makeExcerpt(entry, missing[0]) });
    }
    showFound('named', named, messages.threshold);
    showFound('mentioned', mentioned, messages.mentionedIn);
    byId('nothing').hidden = named.length + mentioned.length > 0;
    pages.show(page, 0);
  }

  pages.onOpen(function () { input.value = ''; });
  input.addEventListener('input', find);
  input.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && input.value) {
      event.preventDefault();
      input.value = '';
      find();
    }
    if (event.key === 'Enter' && pages.shown === page)
      page.querySelector('.tile, tbody tr')?.click();
  });
  document.addEventListener('keydown', function (event) {
    const isSlash = event.key === '/' || event.code === 'Slash';
    if (!isSlash || hasModifier(event) || dossier.isOpen || document.activeElement === input)
      return;

    event.preventDefault();
    input.focus();
  });
}
