import { clock } from './clock.js';
import { timers as schedule } from './data.js';
import { byId, all, make, put } from './dom.js';
import { createScreen } from './screen.js';
import { createSignal } from './signal.js';

export function createTimers(pages, memory) {
  const signal = createSignal(memory);
  const screen = createScreen();
  const timers = schedule.map(build);
  let ticking = 0;

  function build(data) {
    const box = document.querySelector('[data-timer=' + data.id + ']');
    const chip = make('button', 'main');
    chip.hidden = true;
    byId('strip').append(chip);

    return {
      ...data,
      rows: all('.stages li', box),
      chip,
      output: box.querySelector('output'),
      startButton: box.querySelector('.start'),
      stopButton: box.querySelector('.stop'),
      started: null,
      stage: -1
    };
  }

  function isRunning(timer) {
    return timer.started !== null;
  }

  function setStage(timer, stage) {
    timer.stage = stage;
    timer.rows.forEach(function (row, i) {
      if (i === stage)
        row.setAttribute('aria-current', 'step');
      else
        row.removeAttribute('aria-current');
    });
  }

  function setRunning(timer, started) {
    timer.started = started;
    timer.stopButton.disabled = !isRunning(timer);
    timer.chip.hidden = !isRunning(timer);
    if (timers.some(isRunning)) {
      ticking ||= setInterval(tick, 200);
      screen.hold();

      return;
    }

    clearInterval(ticking);
    ticking = 0;
    signal.sleep();
    screen.release();
  }

  function update(timer) {
    /* The wall clock keeps going while a phone sleeps */
    const seconds = Math.max(0, (Date.now() - timer.started) / 1000);
    const stage = timer.stages.findLastIndex(function (second) { return seconds >= second; });
    if (stage !== timer.stage) {
      if (timer.stage >= 0 && seconds < timer.end)
        signal.play();
      setStage(timer, stage);
    }
    put(timer.output, clock(Math.min(seconds, timer.end)));
    put(timer.chip, timer.title + ' ' + timer.output.textContent);

    /* The last stage stays on screen to be read */
    if (seconds >= timer.end)
      setRunning(timer, null);
  }

  function tick() {
    for (const timer of timers.filter(isRunning)) {
      update(timer);
    }
  }

  function start(timer) {
    signal.wake();
    setStage(timer, -1);
    setRunning(timer, Date.now());
    update(timer);

    /* While an earlier incense still holds ordinary ghosts, a second one does not extend the delay */
    if (timer.startsFirst && ![0, 1].includes(timers[0].stage))
      start(timers[0]);
  }

  function reset(timer) {
    setRunning(timer, null);
    setStage(timer, -1);
    put(timer.output, clock(0));
  }

  for (const timer of timers) {
    timer.chip.addEventListener('click', function () { pages.open(byId('p-hunt')); });
    timer.startButton.addEventListener('click', function () { start(timer); });
    timer.stopButton.addEventListener('click', function () { reset(timer); });
  }
  signal.enabled.addEventListener('change', function () {
    if (timers.some(isRunning))
      signal.wake();
  });

  return {
    startByNumber(number) {
      if (timers[number - 1])
        start(timers[number - 1]);
    }
  };
}
