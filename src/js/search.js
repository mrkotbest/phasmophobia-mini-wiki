/* Search: matches in names first, then in texts */

import { messages } from './data.js';
import { byId, make } from './dom.js';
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

  function makeRow({ entry, excerpt }) {
    const row = entry.row.cloneNode(true);
    row.hidden = false;
    if (excerpt)
      row.lastElementChild.replaceChildren(...excerpt);

    return row;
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
  function fill(name, found, lastColumn) {
    const asTable = pages.current.id === 'p-ghosts' && !byId('view-table').hidden;
    const inTable = found.filter(function (match) { return asTable && match.entry.isGhost; });
    const inTiles = found.filter(function (match) { return !inTable.includes(match); });
    byId(name + '-title').hidden = !found.length;
    byId(name).replaceChildren(...inTiles.map(function (match) { return catalog.makeTile(match.entry, match.excerpt); }));
    fillTable(byId(name + '-table'), inTable.map(makeRow), lastColumn);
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
    fill('named', named, messages.threshold);
    fill('mentioned', mentioned, messages.mentionedIn);
    byId('nothing').hidden = named.length + mentioned.length > 0;
    pages.show(page, 0);
  }

  input.addEventListener('input', find);
  input.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      input.value = '';
      find();
    }
    if (event.key === 'Enter' && pages.shown === page)
      page.querySelector('.tile, tbody tr')?.click();
  });
  document.addEventListener('keydown', function (event) {
    const isSlash = event.key === '/' || event.code === 'Slash';
    if (!isSlash || event.ctrlKey || event.altKey || event.metaKey || dossier.isOpen || document.activeElement === input)
      return;

    event.preventDefault();
    input.focus();
  });
}
