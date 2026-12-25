import { messages, speeds } from './data.js';
import { byId, all, put, press } from './dom.js';
import { decimal, fill } from './text.js';

export function createSpeedMeter(catalog, dossier, memory) {
  const difficulty = byId('difficulty');
  const pace = byId('pace');
  const bloodMoon = byId('blood-moon');
  const kinds = all('#kind button');
  const tapsNeeded = 4;
  /* The slowest ghost of a custom game takes almost five seconds for a step */
  const longestPause = 5500;
  const cells = new Map(all('#speed-ghosts button').map(function (cell) { return [catalog.cards.get(cell.dataset.id), cell]; }));
  /* All of them, whatever the evidence filter shows */
  const ids = catalog.ghosts.map(function ({ id }) { return id; });
  let kind;
  let taps = [];
  let customPace;

  function scale() {
    const weather = bloodMoon.checked ? Number(bloodMoon.value) / 100 : 1;

    return Number(pace.value) / 100 * weather;
  }

  function describe(ranges) {
    return ranges.map(function ([slowest, fastest]) {
      const from = decimal(slowest * scale());

      return slowest === fastest ? from : from + '–' + decimal(fastest * scale());
    }).join(' / ');
  }

  function matches(ghost, by, speed) {
    const spread = Math.max(0.1, speed * 0.06);

    return speeds[ghost.id][by].some(function ([slowest, fastest]) { return speed >= slowest * scale() - spread && speed <= fastest * scale() + spread; });
  }

  function readTempo() {
    return taps.length < tapsNeeded ? 0 : 60000 * (taps.length - 1) / (taps.at(-1) - taps[0]);
  }

  function chooseTitle(speed, found) {
    if (!speed)
      return messages.speeds;
    if (found)
      return fill(messages.speedFits, { found, count: catalog.ghosts.length });
    if (kind === 'base' && catalog.ghosts.some(function (ghost) { return matches(ghost, 'chase', speed); }))
      return messages.speedOfChase;

    return messages.speedFitsNone;
  }

  function chooseHint(tempo) {
    if (tempo)
      return fill(messages.tempo, { tempo: Math.round(tempo) });

    return taps.length ? fill(messages.tapsLeft, { count: tapsNeeded - taps.length }) : messages.tapEveryStep;
  }

  function refresh() {
    const tempo = readTempo();
    /* Steps per minute to metres per second, the formula of Phasmo Cheat Sheet */
    const speed = tempo / (60 + 0.075 * tempo);
    let found = 0;
    for (const [ghost, cell] of cells) {
      const hit = speed > 0 && matches(ghost, kind, speed);
      cell.classList.toggle('hit', hit);
      cell.classList.toggle('miss', speed > 0 && !hit);
      put(cell.lastElementChild, describe(speeds[ghost.id][kind]));
      if (hit)
        found++;
    }
    byId('tap-reset').disabled = !taps.length;
    put(byId('speed'), speed ? fill(messages.metresPerSecond, { speed: decimal(speed) }) : messages.tap);
    put(byId('tempo'), chooseHint(tempo));
    put(byId('speed-title'), chooseTitle(speed, found));
  }

  function tap() {
    const now = performance.now();
    if (now - taps.at(-1) > longestPause)
      taps = [];
    taps = [...taps, now].slice(-9);
    refresh();
  }

  byId('tap').addEventListener('pointerdown', function (event) {
    if (event.button === 0)
      tap();
  });
  /* A press from the keyboard arrives only as a click */
  byId('tap').addEventListener('click', function (event) {
    if (event.detail === 0)
      tap();
  });
  byId('tap-reset').addEventListener('click', function () {
    taps = [];
    refresh();
  });

  function setKind(button) {
    kind = button.dataset.kind;
    press(kinds, button);
  }

  /* A preset dictates the speed, only a custom game lets it be chosen */
  function applyDifficulty() {
    const preset = difficulty.selectedOptions[0].dataset.pace;
    pace.disabled = preset !== undefined;
    pace.value = preset ?? customPace;
  }

  function choose(select, value) {
    if ([...select.options].some(function (option) { return option.value === value; }))
      select.value = value;
  }

  function change() {
    memory.save('speed', { difficulty: difficulty.value, pace: customPace, kind });
    refresh();
  }

  for (const button of kinds) {
    button.addEventListener('click', function () {
      setKind(button);
      change();
    });
  }
  difficulty.addEventListener('change', function () {
    applyDifficulty();
    change();
  });
  pace.addEventListener('change', function () {
    customPace = pace.value;
    change();
  });
  bloodMoon.addEventListener('change', refresh);
  for (const [{ id }, cell] of cells) {
    cell.addEventListener('click', function () { dossier.open(id, ids); });
  }

  const saved = memory.load('speed') ?? {};
  choose(difficulty, saved.difficulty);
  choose(pace, saved.pace);
  customPace = pace.value;
  applyDifficulty();
  setKind(kinds.find(function (button) { return button.dataset.kind === saved.kind; }) ?? kinds[0]);
  refresh();

  return { tap };
}
