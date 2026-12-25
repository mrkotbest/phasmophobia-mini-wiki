/* The built pages: links, files and leftovers of the templates */

import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ghosts } from '../content/ghosts.js';
import { items } from '../content/items.js';
import { renderSite } from '../scripts/site.js';

const source = new URL('../src/', import.meta.url);
const pages = renderSite();
const paths = pages.map(function ({ path }) { return path; });
const scripts = readdirSync(new URL('js/', source)).map(function (name) { return readFileSync(new URL('js/' + name, source), 'utf8'); }).join('\n');

function findAll(text, pattern) {
  return [...text.matchAll(pattern)].map(function (match) { return match[1]; });
}

test('the scripts import only files that exist', function () {
  assert.deepEqual(findAll(scripts, /from '\.\/([^']+)'/g).filter(function (file) { return !existsSync(new URL('js/' + file, source)); }), []);
});

for (const { code, path, html } of pages) {
  const ids = findAll(html, /\sid="([^"]+)"/g);
  const local = findAll(html, /(?:href|src)="(?!https?:|#)([^"]+)"/g);

  test(path + ': ids are unique and links to them lead somewhere', function () {
    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(findAll(html, /href="#([^"]+)"/g).filter(function (id) { return !ids.includes(id); }), []);
  });

  test(path + ': every ghost and item has its dossier', function () {
    assert.deepEqual([...ghosts, ...items].filter(function ({ id }) { return !ids.includes(id); }), []);
  });

  test(path + ': every element the scripts look up by id is there', function () {
    assert.deepEqual(findAll(scripts, /byId\('([^']+)'\)/g).filter(function (id) { return !ids.includes(id); }), []);
  });

  test(path + ': local files and pages exist', function () {
    const missing = local.filter(function (address) {
      const target = new URL(address, new URL(path, source));
      const inside = target.href.slice(source.href.length);

      return !paths.includes(inside + 'index.html') && !(/^(?:assets|css|js)\//.test(inside) && existsSync(target));
    });
    assert.deepEqual(missing, []);
  });

  test(path + ': nothing is left of the templates', function () {
    assert.doesNotMatch(html, /undefined|\[object|NaN|^,/m);
  });

  test(path + ': the data for the scripts is readable', function () {
    const data = JSON.parse(html.match(/<script type="application\/json" id="data">(.*)<\/script>/)[1]);
    assert.deepEqual(Object.keys(data).sort(), ['messages', 'speeds', 'timers']);
    assert.deepEqual(findAll(scripts, /messages\.(\w+)/g).filter(function (name) { return !(name in data.messages); }), []);
  });

  test(path + ': the menu leads to every other language and marks its own', function () {
    const [menu] = html.match(/<details id="languages">[\s\S]*?<\/details>/);
    const targets = findAll(menu, /\shref="([^"]+)"/g).map(function (address) { return new URL(address + 'index.html', new URL(path, source)).href.slice(source.href.length); });
    assert.deepEqual(targets, paths.filter(function (other) { return other !== path; }));
    assert.deepEqual(findAll(menu, /aria-current="page" lang="([^"]+)"/g), [code]);
  });

  test(path + ': every dossier carries the name the search knows it by', function () {
    assert.equal(findAll(html, /\sdata-original="([^"]+)"/g).length, ghosts.length + items.length);
  });

  /* The menu names every language in its own words */
  if (new Intl.Locale(code).maximize().script !== 'Cyrl') {
    test(path + ': no Cyrillic in a language that does not use it', function () {
      assert.doesNotMatch(html.replace(/(<details id="languages">[\s\S]*?)<ul>[\s\S]*?<\/ul>/, '$1'), /\p{Script=Cyrillic}/u);
    });
  }
}
