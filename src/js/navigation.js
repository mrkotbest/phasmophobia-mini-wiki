/* Navigation: the address follows what is open, and the Back button follows the address */

import { makeAddress, readAddress } from './address.js';
import { titles } from './data.js';
import { all } from './dom.js';

export function createNavigation(catalog, pages, dossier) {
  const { language } = readAddress();
  const canonical = document.querySelector('link[rel=canonical]');
  let restoring = false;

  /* A dossier belongs to its own tab, wherever it was opened from */
  function currentPlace() {
    const card = dossier.isOpen ? catalog.cards.get(dossier.id) : null;

    return { language, page: pages.nameOf(card?.panel ?? pages.current), entry: card?.id ?? '' };
  }

  /* Phones share the canonical address rather than the one in the bar */
  function write(method, state) {
    const place = currentPlace();
    const address = makeAddress(place);
    history[method](state, '', address);
    canonical.href = address;
    document.title = titles[place.page];
  }

  function followPage() {
    if (!restoring && makeAddress(currentPlace()) !== location.href)
      write('pushState', null);
  }

  /* However many dossiers are paged through, they take one step of the history.
     The step remembers the page below; one opened by a link has none and nowhere to go back to */
  function followDossier() {
    if (restoring)
      return;

    const isAddressed = readAddress().entry !== '';
    if (dossier.isOpen && isAddressed)
      write('replaceState', history.state);
    else if (dossier.isOpen)
      write('pushState', { page: pages.nameOf(pages.current) });
    else if (isAddressed && history.state)
      history.back();
    else if (isAddressed)
      write('replaceState', null);
  }

  function findSection({ page, entry }) {
    if (history.state)
      return pages.find(history.state.page);

    return catalog.cards.get(entry)?.panel ?? pages.find(page);
  }

  function restore() {
    const place = readAddress();
    const section = findSection(place);
    restoring = true;
    if (section !== pages.current)
      pages.open(section);
    if (catalog.cards.has(place.entry))
      dossier.open(place.entry);
    else
      dossier.close();
    restoring = false;

    /* A mistyped address is put right */
    write('replaceState', history.state);
  }

  /* The browser looks for the icons anew from every address, so theirs become full */
  for (const icon of all('link[rel$=icon]')) {
    icon.setAttribute('href', icon.href);
  }
  pages.onOpen(followPage);
  dossier.onChange(followDossier);
  addEventListener('popstate', restore);
  history.scrollRestoration = 'manual';
  restore();
}
