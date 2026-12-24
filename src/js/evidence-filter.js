import { messages } from './data.js';
import { byId, all, make } from './dom.js';
import { countOf } from './text.js';

export function createEvidenceFilter(catalog, memory) {
  const nextState = { '': 'yes', yes: 'no', no: '' };
  const marks = all('.filters [data-e]');
  const listeners = [];
  let fitting = catalog.ghosts;

  function fits(ghost) {
    return marks.every(function (mark) {
      const shown = ghost.evidence.some(function (item) { return item.id === mark.dataset.e; });

      return !mark.dataset.state || (mark.dataset.state === 'yes') === shown;
    });
  }

  function refresh() {
    fitting = catalog.ghosts.filter(fits);
    for (const ghost of catalog.ghosts) {
      ghost.row.hidden = !fitting.includes(ghost);
      ghost.tile.hidden = ghost.row.hidden;
    }
    for (const mark of marks) {
      mark.setAttribute('aria-label', mark.textContent + ': ' + messages.marks[mark.dataset.state]);
    }
    if (fitting.length)
      byId('count').replaceChildren(messages.fitting + ' ', make('b', '', countOf(messages.ghosts, fitting.length)));
    else
      byId('count').textContent = messages.noneFits;
    byId('reset').disabled = marks.every(function (mark) { return !mark.dataset.state; });
    for (const listener of listeners) {
      listener();
    }
  }

  function save() {
    memory.save('evidence', Object.fromEntries(marks.map(function (mark) { return [mark.dataset.e, mark.dataset.state]; })));
  }

  const saved = memory.load('evidence') ?? {};
  for (const mark of marks) {
    if (Object.hasOwn(nextState, saved[mark.dataset.e]))
      mark.dataset.state = saved[mark.dataset.e];
    mark.addEventListener('click', function () {
      mark.dataset.state = nextState[mark.dataset.state];
      save();
      refresh();
    });
  }
  byId('reset').addEventListener('click', function () {
    for (const mark of marks) {
      mark.dataset.state = '';
    }
    save();
    refresh();
  });

  return {
    refresh,
    onChange(listener) { listeners.push(listener); },
    get fitting() { return fitting; }
  };
}
