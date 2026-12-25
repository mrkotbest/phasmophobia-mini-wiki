import { bloodMoonPace, difficulties, paces, timers } from '../../content/hunt.js';
import { clock } from '../js/clock.js';
import { attribute, join, openPanel } from './html.js';

function timer({ id, stages }, page, key) {
  const texts = page.timers[id];

  return join([
    `<div class="timer" data-timer="${id}">`,
    `<h3>${texts.title}</h3>`,
    `<output role="timer">${clock(0)}</output>`,
    `<p>${texts.note}</p>`,
    '<ol class="stages">',
    stages.map(function (second, i) { return `<li><span>${clock(second)}</span><span>${texts.stages[i]}</span></li>`; }),
    '</ol>',
    '<div class="buttons">',
    `<button class="main start" title="${attribute(page.hunt.key)} ${key}">${page.hunt.start}</button>`,
    `<button class="plain stop" disabled autocomplete="off">${page.hunt.stop}</button>`,
    '</div>',
    '</div>'
  ]);
}

function difficultyOption({ id, pace }, page) {
  const speed = pace ? ` data-pace="${pace}"` : '';

  return `<option value="${id}"${speed}${id === 'intermediate' ? ' selected' : ''}>${page.hunt.difficulties[id]}</option>`;
}

function speedTools(page) {
  return join([
    '<div class="tools">',
    `<h2>${page.hunt.speed}</h2>`,
    `<label>${page.hunt.difficulty}`,
    '<select id="difficulty" autocomplete="off">',
    difficulties.map(function (difficulty) { return difficultyOption(difficulty, page); }),
    '</select>',
    '</label>',
    `<label>${page.hunt.pace}`,
    '<select id="pace" disabled autocomplete="off">',
    paces.map(function (pace) { return `<option value="${pace}"${pace === 100 ? ' selected' : ''}>${pace}%</option>`; }),
    '</select>',
    '</label>',
    `<label><input type="checkbox" id="blood-moon" value="${bloodMoonPace}" autocomplete="off"> ${page.hunt.bloodMoon}</label>`,
    '</div>'
  ]);
}

export function huntSection(ghosts, { page, messages, tab }) {
  return join([
    openPanel('hunt', tab),
    '<div class="tools">',
    `<h2>${page.hunt.timers}</h2>`,
    `<label><input type="checkbox" id="beep" checked> ${page.hunt.beep}</label>`,
    '</div>',
    '<div class="timers">',
    timers.map(function (facts, i) { return timer(facts, page, i + 1); }),
    '</div>',
    speedTools(page),
    '<div class="meter-box">',
    '<div class="pad">',
    `<button id="tap" title="${attribute(page.hunt.key)} T"><b id="speed">${messages.tap}</b><span id="tempo">${messages.tapEveryStep}</span></button>`,
    `<button class="plain" id="tap-reset" disabled>${page.hunt.restart}</button>`,
    '</div>',
    '<div>',
    '<div class="tools">',
    `<p id="speed-title" aria-live="polite">${messages.speeds}</p>`,
    `<div class="seg" role="group" aria-label="${attribute(page.hunt.sight)}" id="kind">`,
    `<button data-kind="base" aria-pressed="true">${page.hunt.unseen}</button>`,
    `<button data-kind="chase" aria-pressed="false">${page.hunt.chase}</button>`,
    '</div>',
    '</div>',
    '<div class="pace" id="speed-ghosts">',
    ghosts.map(function ({ facts, texts }) { return `<button data-id="${facts.id}"><b>${texts.name}</b><span></span></button>`; }),
    '</div>',
    '</div>',
    '</div>',
    '</section>'
  ]);
}
