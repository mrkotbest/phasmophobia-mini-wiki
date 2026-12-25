/* Screen: stays on while a timer runs, where the browser allows it */

export function createScreen() {
  let wanted = false;
  let waiting = false;
  let lock = null;

  async function request() {
    const held = lock && !lock.released;
    if (!wanted || waiting || held || document.hidden || !navigator.wakeLock)
      return;

    waiting = true;
    try {
      lock = await navigator.wakeLock.request('screen');
    }
    catch (error) {
      console.warn('The screen may go dark while a timer runs', error);
    }
    waiting = false;

    /* The timer may have been stopped while the browser was answering */
    if (!wanted)
      release();
  }

  function hold() {
    wanted = true;
    request();
  }

  function release() {
    wanted = false;
    lock?.release();
    lock = null;
  }

  /* The browser lets the screen go whenever the page is hidden */
  document.addEventListener('visibilitychange', request);

  return { hold, release };
}
