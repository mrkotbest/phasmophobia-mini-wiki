/* The list of languages opens on its own; here it closes the way any menu does */

import { byId } from './dom.js';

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
