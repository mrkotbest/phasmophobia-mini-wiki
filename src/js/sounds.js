import { messages } from './data.js';
import { byId, make } from './dom.js';

export function createSounds() {
  const audio = new Audio();
  let playing = null;

  function stop() {
    audio.pause();
    playing?.setAttribute('aria-pressed', false);
    playing = null;
  }

  function reportFailure(button, error) {
    console.error('Sound failed', button.dataset.src, error);
    button.classList.add('bad');
    const box = button.closest('.sound');
    const note = box.querySelector('.sound-error') ?? make('p', 'sound-error');
    note.role = 'alert';
    note.textContent = error.name === 'NotSupportedError' ? messages.soundUnsupported : messages.soundFailed;
    box.append(note);
  }

  async function toggle(button) {
    const wasPlaying = playing === button;
    stop();
    if (wasPlaying)
      return;

    playing = button;
    button.setAttribute('aria-pressed', true);
    button.classList.remove('bad');
    button.closest('.sound').querySelector('.sound-error')?.remove();
    audio.src = button.dataset.src;
    try {
      await audio.play();
    }
    catch (error) {
      /* Another sound or a closed dossier interrupts the load, nothing is broken then */
      if (error.name === 'AbortError') {
        console.debug('Sound interrupted', button.dataset.src);

        return;
      }

      reportFailure(button, error);
      if (playing === button)
        stop();
    }
  }

  audio.addEventListener('ended', stop);
  /* A media key or unplugged headphones pause the sound past the button */
  audio.addEventListener('pause', function () {
    if (audio.paused)
      stop();
  });
  /* A failure before the start is caught where the sound is started */
  audio.addEventListener('error', function () {
    if (!playing || audio.readyState === HTMLMediaElement.HAVE_NOTHING)
      return;

    reportFailure(playing, audio.error);
    stop();
  });
  byId('slot').addEventListener('click', function (event) {
    const button = event.target.closest('.play');
    if (button)
      toggle(button);
  });

  return { stop };
}
