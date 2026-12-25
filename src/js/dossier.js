/* Dossier: pages through the list it was opened from */

import { messages } from './data.js';
import { byId, all, hasModifier } from './dom.js';
import { createListeners } from './listeners.js';
import { fill } from './text.js';

export function createDossier(catalog, sounds) {
  const dialog = byId('dossier');
  const slot = byId('slot');
  const listeners = createListeners();
  const wheel = { last: 0, moved: 0, sum: 0, scrolled: false };
  let list = [];
  let index = 0;
  let pressedOutside = false;

  function idsIn(root) {
    return all('.tile:not([hidden]), .found tbody tr', root).map(function (element) { return element.dataset.id; });
  }

  function setStep(button, target, text) {
    const entry = catalog.cards.get(list[target]);
    button.disabled = !entry;
    button.title = entry ? text + ': ' + entry.name : '';
    button.setAttribute('aria-label', button.title || text);
  }

  function render(id) {
    const { card, label } = catalog.cards.get(id);
    sounds.stop();
    index = list.indexOf(id);
    /* The focus would vanish together with the old dossier */
    if (slot.contains(document.activeElement))
      slot.focus();
    slot.replaceChildren(card);
    slot.scrollTop = 0;
    setStep(byId('prev'), index - 1, messages.previous);
    setStep(byId('next'), index + 1, messages.next);
    byId('label').textContent = label;
    byId('place').textContent = fill(messages.place, { index: index + 1, total: list.length });
    listeners.notify();
  }

  function open(id, ids = []) {
    list = ids.includes(id) ? ids : idsIn(catalog.cards.get(id).panel);
    if (!list.includes(id))
      list = [id];
    if (!dialog.open)
      dialog.showModal();
    render(id);
  }

  function close() {
    dialog.close();
  }

  function move(step) {
    const id = list[index + step];
    if (id)
      render(id);
  }

  /* Gaps inside the dossier belong to the dialog itself, so only coordinates tell a click beside it */
  function isOutside(event) {
    const box = dialog.getBoundingClientRect();

    return event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom);
  }

  /* A long dossier scrolls to its edge first, and only a new movement turns the page,
     so the end of the text is never skipped */
  function turnByWheel(event) {
    if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY))
      return;

    const down = event.deltaY > 0;
    const room = down ? slot.scrollHeight - slot.clientHeight - slot.scrollTop : slot.scrollTop;
    const paused = event.timeStamp - wheel.last > 250;
    wheel.last = event.timeStamp;
    if (paused)
      wheel.scrolled = false;
    if (paused || down !== wheel.sum > 0)
      wheel.sum = 0;
    if (room > 1)
      wheel.scrolled = true;
    if (wheel.scrolled || event.timeStamp - wheel.moved < 200)
      return;

    wheel.sum += event.deltaY * (event.deltaMode ? 33 : 1);
    if (Math.abs(wheel.sum) < 60)
      return;

    wheel.sum = 0;
    wheel.moved = event.timeStamp;
    move(down ? 1 : -1);
  }

  byId('prev').addEventListener('click', function () { move(-1); });
  byId('next').addEventListener('click', function () { move(1); });
  byId('close').addEventListener('click', close);
  dialog.addEventListener('close', sounds.stop);
  dialog.addEventListener('close', listeners.notify);
  dialog.addEventListener('wheel', turnByWheel, { passive: true });
  /* On the document: a disabled arrow button drops the focus out of the dialog */
  document.addEventListener('keydown', function (event) {
    if (!dialog.open || event.shiftKey || hasModifier(event))
      return;

    if (event.key === 'ArrowLeft')
      move(-1);
    if (event.key === 'ArrowRight')
      move(1);
  });

  /* Closes only when pressed and released outside: a text selection may end beyond the edge */
  dialog.addEventListener('pointerdown', function (event) { pressedOutside = isOutside(event); });
  dialog.addEventListener('click', function (event) {
    if (pressedOutside && isOutside(event))
      close();
  });

  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[href^="#"]');
    const entry = event.target.closest('.tile, .journal tbody tr');
    /* The browser opens the link in a new tab or window itself */
    if (link && (event.shiftKey || hasModifier(event)))
      return;

    if (link)
      event.preventDefault();
    if (entry)
      open(entry.dataset.id, idsIn(entry.closest('section')));
    else if (link)
      open(link.hash.slice(1), dialog.open ? list : undefined);
  });

  return {
    open,
    close,
    onChange: listeners.add,
    get id() { return list[index]; },
    get isOpen() { return dialog.open; }
  };
}
