/* Pages: home, tabs and search results, each keeps its own scroll position */

import { byId, all } from './dom.js';

export function createPages() {
  const tabs = all('[role=tab]');
  const sections = all('main > section');
  const positions = new Map();
  const search = byId('search');
  let current = null;
  let shown = null;

  function show(section, top) {
    if (shown)
      positions.set(shown, scrollY);
    for (const other of sections) {
      other.hidden = other !== section;
    }
    shown = section;
    scrollTo({ top: top ?? positions.get(section) ?? 0, behavior: 'instant' });
  }

  function panelOf(tab) {
    return byId(tab.getAttribute('aria-controls'));
  }

  function open(section, top) {
    search.value = '';
    current = section;
    /* One stop for the Tab key, the arrows do the rest; the home page has no tab of its own */
    const active = tabs.find(function (tab) { return panelOf(tab) === section; });
    for (const tab of tabs) {
      tab.setAttribute('aria-selected', tab === active);
      tab.tabIndex = tab === (active ?? tabs[0]) ? 0 : -1;
    }
    show(section, top);
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { open(panelOf(tab)); });
    tab.addEventListener('keydown', function (event) {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step)
        return;

      const next = tabs[(i + step + tabs.length) % tabs.length];
      open(panelOf(next));
      next.focus();
    });
  });
  byId('home').addEventListener('click', function () { open(byId('p-home'), 0); });

  return {
    open,
    show,
    get current() { return current; },
    get shown() { return shown; }
  };
}
