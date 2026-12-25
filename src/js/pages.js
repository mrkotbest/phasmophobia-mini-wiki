/* Pages: home, tabs and search results, each keeps its own scroll position */

import { byId, all, hasModifier } from './dom.js';
import { createListeners } from './listeners.js';

export function createPages() {
  const tabs = all('[role=tab]');
  const sections = all('main > section');
  const positions = new Map();
  const home = byId('p-home');
  const listeners = createListeners();
  let current = null;
  let shown = null;

  function show(section, top) {
    if (shown)
      positions.set(shown, scrollY);
    for (const other of sections) {
      other.hidden = other !== section;
    }
    /* The first section may be scrolled already while the scripts were loading */
    const start = shown ? 0 : scrollY;
    shown = section;
    scrollTo({ top: top ?? positions.get(section) ?? start, behavior: 'instant' });
  }

  function panelOf(tab) {
    return byId(tab.getAttribute('aria-controls'));
  }

  function nameOf(section) {
    return section === home ? '' : section.id.replace('p-', '');
  }

  /* An unknown name leads home */
  function find(name) {
    return tabs.map(panelOf).find(function (section) { return nameOf(section) === name; }) ?? home;
  }

  function open(section, top) {
    current = section;
    /* One stop for the Tab key, the arrows do the rest; the home page has no tab of its own */
    const active = tabs.find(function (tab) { return panelOf(tab) === section; });
    for (const tab of tabs) {
      tab.setAttribute('aria-selected', tab === active);
      tab.tabIndex = tab === (active ?? tabs[0]) ? 0 : -1;
    }
    show(section, top);
    listeners.notify();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { open(panelOf(tab)); });
    tab.addEventListener('keydown', function (event) {
      /* A held key would fill the history with steps, and Alt with an arrow belongs to the browser */
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step || event.repeat || event.shiftKey || hasModifier(event))
        return;

      const next = tabs[(i + step + tabs.length) % tabs.length];
      open(panelOf(next));
      next.focus();
    });
  });
  byId('home').addEventListener('click', function () { open(home, 0); });

  return {
    open,
    show,
    find,
    nameOf,
    onOpen: listeners.add,
    get current() { return current; },
    get shown() { return shown; }
  };
}
