/* Languages: the list opens on its own, closes the way any menu does and leads to the same tab */

import { makeAddress, readAddress } from './address.js';
import { byId, all } from './dom.js';

export function createLanguages() {
  const menu = byId('languages');

  function close() {
    menu.open = false;
  }

  /* A press rather than a click: the start of a scroll closes the list too */
  document.addEventListener('pointerdown', function (event) {
    if (!menu.contains(event.target))
      close();
  });
  menu.querySelector('ul').addEventListener('click', close);
  addEventListener('popstate', close);
  menu.addEventListener('toggle', function () {
    for (const link of all('a[href]', menu)) {
      link.href = makeAddress({ ...readAddress(), language: link.hreflang });
    }
  });
  menu.addEventListener('focusout', function (event) {
    if (event.relatedTarget && !menu.contains(event.relatedTarget))
      close();
  });
  menu.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !menu.open)
      return;

    event.preventDefault();
    close();
    menu.querySelector('summary').focus();
  });
}
