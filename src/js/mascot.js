/* The living ghost of the home page */

import { byId } from './dom.js';
import { createMascotDrawing } from './mascot-drawing.js';
import { createGaze } from './mascot-gaze.js';
import { tricks } from './mascot-tricks.js';

export function createMascot() {
  const button = byId('mascot');
  const drawing = createMascotDrawing(button);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const gaze = createGaze(button, reducedMotion);
  const blinkSeconds = 0.17;
  const longestStep = 0.05;
  let now = 0;
  let lastFrame = 0;
  let frame = 0;
  let nextBlink = 2;
  let trick = null;
  let lastTrick = null;
  let trickStart = 0;

  /* Now and then twice in a row */
  function blink() {
    if (now > nextBlink + blinkSeconds)
      nextBlink = now + (Math.random() < 0.2 ? 0.1 : 2 + Math.random() * 3.5);
    if (now < nextBlink)
      return 1;

    return 1 - 0.92 * Math.sin(Math.PI * (now - nextBlink) / blinkSeconds);
  }

  function makePose() {
    const { look, drowsiness } = gaze;

    return {
      x: 0,
      y: 0,
      lean: 0,
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      faceX: 15 * look.x,
      faceY: 13 * look.y + 5 * drowsiness,
      faceOpacity: 1,
      eyes: blink() * (1 - 0.86 * drowsiness),
      mouth: 1 - 0.35 * drowsiness
    };
  }

  function float(pose) {
    const breath = Math.sin(now * 1.7);
    pose.x = 4 * gaze.look.x;
    pose.y = 5 * breath;
    pose.lean = 5 * gaze.look.x;
    pose.scaleX = 1 - 0.012 * breath;
    pose.scaleY = 1 + 0.012 * breath;
  }

  function playTrick(pose) {
    const progress = (now - trickStart) / trick.seconds;
    if (progress < 1)
      trick.play(pose, progress);
    else
      trick = null;
  }

  function live(time) {
    /* After a pause the ghost goes on from where it stopped */
    const passed = Math.min(longestStep, (time - lastFrame) / 1000);
    lastFrame = time;
    now += passed;
    gaze.update(now, passed);

    const pose = makePose();
    if (!reducedMotion.matches) {
      float(pose);
      drawing.drawHem(now);
    }
    if (trick)
      playTrick(pose);
    drawing.draw(pose);
    frame = requestAnimationFrame(live);
  }

  function startTrick(next) {
    if (trick)
      return;

    /* Without motion the ghost answers with a blink */
    if (reducedMotion.matches) {
      nextBlink = now;

      return;
    }

    trick = next;
    lastTrick = next;
    trickStart = now;
  }

  /* Startled out of a doze, the ghost jumps */
  function wake() {
    if (gaze.isDozing(now))
      startTrick(tricks.hop);
    gaze.wake(now);
  }

  function notice(event) {
    gaze.follow(event);
    wake();
  }

  function answer() {
    wake();
    const others = Object.values(tricks).filter(function (other) { return other !== lastTrick; });
    startTrick(others[Math.floor(Math.random() * others.length)]);
  }

  document.addEventListener('pointermove', notice);
  document.addEventListener('pointerdown', notice);
  /* A lifted finger leaves too, the ghost keeps looking at the place of the tap */
  document.documentElement.addEventListener('pointerleave', function (event) {
    if (event.pointerType !== 'touch')
      gaze.follow(null);
  });
  button.addEventListener('click', answer);

  /* Out of sight the ghost rests: on another tab or below the fold */
  new IntersectionObserver(function (entries) {
    cancelAnimationFrame(frame);
    trick = null;
    if (entries.at(-1).isIntersecting)
      frame = requestAnimationFrame(live);
  }).observe(button);
}
