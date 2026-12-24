/* Signal: the audio device is held only while a timer runs */

import { byId } from './dom.js';

export function createSignal(memory) {
  const enabled = byId('beep');
  let context = null;

  enabled.checked = memory.load('beep') ?? true;
  enabled.addEventListener('change', function () { memory.save('beep', enabled.checked); });

  /* Phones allow sound only from a tap, so this is called from the start button; a timer runs without sound too */
  function wake() {
    if (!enabled.checked || !window.AudioContext)
      return;

    context ??= new AudioContext();
    context.resume();
  }

  function sleep() {
    context?.suspend();
  }

  function play() {
    if (!enabled.checked || !context)
      return;

    const now = context.currentTime;
    const tone = context.createOscillator();
    const volume = context.createGain();
    volume.gain.setValueAtTime(0.15, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    tone.frequency.value = 880;
    tone.connect(volume).connect(context.destination);
    tone.start();
    tone.stop(now + 0.35);
  }

  return { enabled, wake, sleep, play };
}
