/* Ghost views: tiles, table, comparison */

import { messages, speeds } from './data.js';
import { byId, all, make, press } from './dom.js';

export function createGhostViews(catalog, evidenceFilter) {
  const buttons = all('.views button');
  const box = byId('versus');
  const left = byId('left');
  const right = byId('right');
  let pairChosen = false;

  function addLine(title, build) {
    const pair = [catalog.cards.get(left.value), catalog.cards.get(right.value)];
    pair.forEach(function (ghost, i) {
      const cell = make('div', 'cell');
      cell.append(make('h3', '', title), ...build(ghost, pair[1 - i]));
      box.append(cell);
    });
  }

  function addValue(title, read) {
    addLine(title, function (ghost, other) { return [make('p', read(ghost) === read(other) ? 'same' : 'differs', read(ghost))]; });
  }

  function buildEvidence(ghost, other) {
    return all('.ev', ghost.tile).flatMap(function (original) {
      const mark = original.cloneNode(true);
      mark.classList.toggle('same', other.evidence.some(function (item) { return !item.fake && item.id === mark.dataset.e; }));

      return [mark, ' '];
    });
  }

  function addBlock(name) {
    const selector = '[data-block=' + name + '] ';
    const title = catalog.cards.get(left.value).card.querySelector(selector + 'h4').textContent;
    addLine(title, function (ghost) { return [ghost.card.querySelector(selector + 'ul').cloneNode(true)]; });
  }

  function muteRepeated(items) {
    for (const item of items) {
      item.classList.toggle('same', items.some(function (other) { return other !== item && other.textContent === item.textContent; }));
    }
  }

  function compare() {
    for (const cell of all('.cell', box)) {
      cell.remove();
    }
    addLine(messages.evidence, buildEvidence);
    addValue(messages.threshold, function (ghost) { return ghost.hunt; });
    addValue(messages.huntSpeed, function (ghost) { return speeds[ghost.id].text; });
    addBlock('signs');
    addBlock('traits');
    muteRepeated(all('li', box));
  }

  function choosePair() {
    const [first, second] = evidenceFilter.fitting;
    left.value = first?.id ?? left.options[0].value;
    right.value = second?.id ?? left.options[left.selectedIndex ? 0 : 1].value;
  }

  function show(button) {
    press(buttons, button);
    for (const other of buttons) {
      byId(other.dataset.view).hidden = other !== button;
    }
    const comparing = button.dataset.view === 'view-compare';
    byId('ghosts-title').textContent = comparing ? messages.comparison : messages.evidence;
    byId('evidence').hidden = comparing;
    byId('key').hidden = comparing;
    if (!comparing)
      return;

    if (!pairChosen)
      choosePair();
    compare();
  }

  for (const select of [left, right]) {
    for (const ghost of catalog.ghosts) {
      select.add(new Option(ghost.name, ghost.id));
    }
    select.addEventListener('change', function () {
      pairChosen = true;
      compare();
    });
  }
  for (const button of buttons) {
    button.addEventListener('click', function () { show(button); });
  }
}
