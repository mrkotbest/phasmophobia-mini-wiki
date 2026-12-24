import { byId } from './dom.js';

export function createFlashlight(dossier) {
  const button = byId('darken');
  const darkness = byId('darkness');
  let watching = null;

  function aim(x, y) {
    darkness.style.setProperty('--x', x + 'px');
    darkness.style.setProperty('--y', y + 'px');
  }

  function followPointer(event) {
    aim(event.clientX, event.clientY);
  }

  /* A finger that scrolls the page sends no pointer moves */
  function followFinger(event) {
    aim(event.touches[0].clientX, event.touches[0].clientY);
  }

  function lightOnEscape(event) {
    if (event.key === 'Escape' && !event.defaultPrevented && !dossier.isOpen)
      setDark(false);
  }

  function setDark(dark) {
    darkness.hidden = !dark;
    button.setAttribute('aria-pressed', dark);
    watching?.abort();
    if (!dark)
      return;

    watching = new AbortController();
    const options = { passive: true, signal: watching.signal };
    document.addEventListener('pointermove', followPointer, options);
    document.addEventListener('pointerdown', followPointer, options);
    document.addEventListener('touchmove', followFinger, options);
    document.addEventListener('keydown', lightOnEscape, options);
  }

  button.addEventListener('click', function () {
    const box = button.getBoundingClientRect();
    aim(box.left + box.width / 2, box.top + box.height / 2);
    setDark(darkness.hidden);
  });
}
