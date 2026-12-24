/* Puts a pose on the picture of the ghost. The numbers are in the units of the picture */

import { all } from './dom.js';

export function createMascotDrawing(root) {
  const figure = root.querySelector('.figure');
  const body = root.querySelector('.body');
  const face = root.querySelector('.face');
  const [leftEye, rightEye] = all('.eye', root);
  const mouth = root.querySelector('.mouth');
  const floor = 210;

  function scaleAround(x, y, scaleX, scaleY) {
    return `translate(${x} ${y}) scale(${scaleX} ${scaleY}) translate(${-x} ${-y})`;
  }

  function stretch(ellipse, share, tilt = 0) {
    const x = ellipse.cx.baseVal.value;
    const y = ellipse.cy.baseVal.value;
    ellipse.setAttribute('transform', `rotate(${tilt} ${x} ${y}) ${scaleAround(x, y, 1, share)}`);
  }

  /* The same outline as in the picture, but the folds of the hem go up and down in turn */
  function drawHem(time) {
    const foldWidth = 28.8;
    const levels = Array.from({ length: 6 }, function (_, i) { return 208 + 3.5 * Math.sin(time * 2.6 + i * 1.3); });
    let path = `M56 ${levels[5]}V116a72 72 0 0 1 144 0V${levels[0]}`;
    for (let i = 0; i < 5; i++) {
      const depth = i % 2 ? -22 : 22;
      const start = 200 - foldWidth * i;
      const end = start - foldWidth;
      path += `C${start} ${levels[i] + depth} ${end} ${levels[i + 1] + depth} ${end} ${levels[i + 1]}`;
    }
    body.setAttribute('d', path + 'z');
  }

  function draw(pose) {
    figure.setAttribute('transform', `translate(${pose.x} ${pose.y}) rotate(${pose.lean} 128 ${floor}) ${scaleAround(128, floor, pose.scaleX, pose.scaleY)}`);
    figure.setAttribute('opacity', pose.opacity);
    face.setAttribute('transform', `translate(${pose.faceX} ${pose.faceY})`);
    face.setAttribute('opacity', pose.faceOpacity);
    /* The eyes slant towards each other, which looks angry when they narrow: closing, they slant the other way */
    const tilt = 24 * Math.max(0, 1 - pose.eyes);
    stretch(leftEye, pose.eyes, -tilt);
    stretch(rightEye, pose.eyes, tilt);
    stretch(mouth, pose.mouth);
  }

  return { draw, drawHem };
}
