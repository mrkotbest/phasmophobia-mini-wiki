/* A slip in the texts or the facts shows nowhere until a page is opened, so they are checked here */

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { evidence } from '../content/evidence.js';
import { ghosts } from '../content/ghosts.js';
import { difficulties, timers } from '../content/hunt.js';
import { items } from '../content/items.js';
import { gameLanguage, languages } from '../content/languages.js';

const entries = [...ghosts, ...items];
const [first] = languages;

function idsOf(facts) {
  return facts.map(function ({ id }) { return id; });
}

/* The same tree with placeholders, tags and links in place of the texts */
function shapeOf(value) {
  if (typeof value === 'string')
    return (value.match(/href="[^"]*"|<\/?\w+|\{\w+\}/g) ?? []).sort().join(' ');
  if (Array.isArray(value))
    return value.map(shapeOf);

  return Object.fromEntries(Object.keys(value).sort().map(function (key) { return [key, shapeOf(value[key])]; }));
}

/* Plural forms are the one place where languages differ by design */
function withoutPlurals({ ghosts: forms, ...messages }) {
  return messages;
}

test('ids are unique', function () {
  assert.equal(new Set(idsOf(entries)).size, entries.length);
  assert.equal(new Set(languages.map(function ({ code }) { return code; })).size, languages.length);
});

test('every ghost has known evidence and hunt thresholds in percent', function () {
  for (const { id, evidence: own, always, fake, sanity } of ghosts) {
    assert.equal(new Set(own).size, 3, id);
    assert.ok([...own, fake ?? own[0]].every(function (name) { return evidence.includes(name); }), id);
    assert.ok(always === undefined || own.includes(always), id);
    assert.ok(!own.includes(fake), id);
    assert.ok(sanity.every(function (percent) { return percent > 0 && percent <= 100; }), id);
  }
});

/* The wiki keeps a file in the folders its name hashes to, so a slip in either shows here */
test('files of the wiki have the right path', function () {
  const files = entries.flatMap(function ({ photo = [], sounds = [], cards = [] }) { return [photo, sounds, cards.map(function ({ picture }) { return picture; })].flat(Infinity); });
  for (const file of files) {
    const [, folder, name] = file.match(/^(.+)\/([^/?]+)\?cb=\d+$/) ?? [];
    assert.ok(name, file);
    const hash = createHash('md5').update(decodeURIComponent(name)).digest('hex');
    assert.equal(folder, hash[0] + '/' + hash.slice(0, 2), file);
  }
});

test('speed ranges go from slow to fast', function () {
  for (const { id, speed } of ghosts) {
    for (const [slowest, fastest] of [...speed?.base ?? [], ...speed?.chase ?? []]) {
      assert.ok(slowest > 0 && slowest <= fastest, id);
    }
  }
});

test('timer stages go in order and the timer outlives the last one', function () {
  for (const { id, stages, end } of timers) {
    const moments = [...stages, end];
    assert.deepEqual(moments, [...new Set(moments)].sort(function (a, b) { return a - b; }), id);
  }
});

test('the language of the game is among the translations', function () {
  assert.ok(languages.some(function ({ code }) { return code === gameLanguage; }));
});

for (const { code, texts } of languages) {
  const { page, messages } = texts;

  test(code + ': every fact has its text and every text its fact', function () {
    assert.deepEqual(Object.keys(texts.ghosts).sort(), idsOf(ghosts).sort());
    assert.deepEqual(Object.keys(texts.items).sort(), idsOf(items).sort());
    assert.deepEqual(Object.keys(page.evidence).sort(), evidence.toSorted());
    assert.deepEqual(Object.keys(page.hunt.difficulties).sort(), idsOf(difficulties).sort());
    assert.deepEqual(Object.keys(page.timers).sort(), idsOf(timers).sort());
  });

  test(code + ': sounds, cards and timer stages match the facts in number', function () {
    for (const { id, sounds = [], cards = [] } of entries) {
      const own = texts.ghosts[id] ?? texts.items[id];
      assert.equal((own.sounds ?? []).length, sounds.length, id);
      assert.equal((own.cards ?? []).length, cards.length, id);
      sounds.forEach(function (files, i) {
        const { tracks } = own.sounds[i];
        assert.ok(typeof tracks === 'string' || tracks.length === files.length, id);
      });
    }
    for (const { id, stages } of timers) {
      assert.equal(page.timers[id].stages.length, stages.length, id);
    }
  });

  test(code + ': a ghost with its own speed says so', function () {
    for (const { id, speed } of ghosts) {
      assert.ok(!speed || texts.ghosts[id].speed, id);
    }
  });

  test(code + ': notes have titles and table rows are full', function () {
    for (const { id } of entries) {
      const { notes = {}, table } = texts.ghosts[id] ?? texts.items[id];
      assert.ok(Object.keys(notes).every(function (name) { return name in page.dossier.notes; }), id);
      assert.ok(!table || table.rows.every(function (row) { return row.length === table.head.length; }), id);
    }
  });

  test(code + ': every plural form is there', function () {
    const rules = new Intl.PluralRules(code);
    for (let count = 0; count <= ghosts.length; count++) {
      assert.ok(messages.ghosts[rules.select(count)], String(count));
    }
  });

  if (texts !== first.texts) {
    test(code + ': built the same way as the first language', function () {
      assert.deepEqual(shapeOf(page), shapeOf(first.texts.page));
      assert.deepEqual(shapeOf(withoutPlurals(messages)), shapeOf(withoutPlurals(first.texts.messages)));
      for (const { id } of entries) {
        assert.deepEqual(shapeOf(texts.ghosts[id] ?? texts.items[id]), shapeOf(first.texts.ghosts[id] ?? first.texts.items[id]), id);
      }
    });
  }
}
