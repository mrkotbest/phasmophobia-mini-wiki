/* What the ghost on the home page does when clicked. Each trick changes the pose by its progress from 0 to 1 */

/* Rises and falls once between two moments, rests outside them */
function wave(progress, from, to) {
  return progress <= from || progress >= to ? 0 : Math.sin(Math.PI * (progress - from) / (to - from));
}

function smooth(value) {
  const x = Math.min(1, Math.max(0, value));

  return x * x * (3 - 2 * x);
}

/* Comes quickly, stays, leaves slowly */
function hold(progress) {
  return smooth(progress / 0.18) * smooth((1 - progress) / 0.35);
}

function hop(pose, progress) {
  const ground = wave(progress, 0, 0.22) + wave(progress, 0.68, 1);
  const air = wave(progress, 0.2, 0.7);
  pose.y -= 40 * air;
  pose.scaleX *= 1 + 0.13 * ground - 0.05 * air;
  pose.scaleY *= 1 - 0.17 * ground + 0.07 * air;
  pose.eyes *= 1 - 0.75 * hold(progress);
}

function scare(pose, progress) {
  const strength = hold(progress);
  pose.x += 2.5 * strength * Math.sin(progress * 70);
  pose.scaleX *= 1 + 0.16 * strength;
  pose.scaleY *= 1 + 0.16 * strength;
  pose.eyes *= 1 + 0.25 * strength;
  pose.mouth *= 1 + 0.75 * strength;
}

/* The back of the ghost has no face */
function spin(pose, progress) {
  const turn = Math.cos(2 * Math.PI * smooth(progress));
  pose.y -= 16 * wave(progress, 0, 1);
  pose.scaleX *= Math.max(0.05, Math.abs(turn));
  pose.faceOpacity = turn > 0 ? 1 : 0;
}

function vanish(pose, progress) {
  const strength = hold(progress);
  pose.x += 10 * strength * Math.sin(progress * 12);
  pose.y -= 14 * strength;
  pose.opacity = 1 - 0.95 * strength;
}

export const tricks = {
  hop: { play: hop, seconds: 0.8 },
  scare: { play: scare, seconds: 1.1 },
  spin: { play: spin, seconds: 0.9 },
  vanish: { play: vanish, seconds: 1.8 }
};
