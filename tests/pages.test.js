/* The built pages: links, files and leftovers of the templates */

import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { languages } from '../content/languages.js';
import { renderSite } from '../scripts/site.js';

const source = new URL('../src/', import.meta.url);
const pages = renderSite();
const paths = pages.map(function ({ path }) { return path; });

function findAll(text, pattern) {
  return [...text.matchAll(pattern)].map(function (match) { return match[1]; });
}

test('every language has a page', function () {
  assert.equal(pages.length, languages.length);
});

for (const { code, path, html } of pages) {
  const ids = findAll(html, /\sid="([^"]+)"/g);
  const local = findAll(html, /(?:href|src)="(?!https?:|#)([^"]+)"/g);

  test(path + ': ids are unique and links to them lead somewhere', function () {
    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(findAll(html, /href="#([^"]+)"/g).filter(function (id) { return !ids.includes(id); }), []);
  });

  test(path + ': local files and pages exist', function () {
    const missing = local.filter(function (address) {
      const target = new URL(address, new URL(path, source));
      const inside = target.href.slice(source.href.length);

      return !existsSync(target) && !paths.includes(inside + 'index.html') || inside.startsWith('templates');
    });
    assert.deepEqual(missing, []);
  });

  test(path + ': nothing is left of the templates', function () {
    assert.doesNotMatch(html, /undefined|\[object|NaN|^,/m);
  });

  test(path + ': the data for the scripts is readable', function () {
    const data = JSON.parse(html.match(/<script type="application\/json" id="data">(.*)<\/script>/)[1]);
    assert.deepEqual(Object.keys(data).sort(), ['messages', 'speeds', 'timers']);
  });

  /* The switch names the other languages in their own words */
  test(path + ': no Cyrillic in a language that does not use it', function () {
    if (new Intl.Locale(code).maximize().script !== 'Cyrl')
      assert.doesNotMatch(html.replace(/<nav class="languages"[\s\S]*?<\/nav>/, ''), /\p{Script=Cyrillic}/u);
  });
}
