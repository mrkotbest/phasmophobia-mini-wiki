/* The built pages: links, files and leftovers of the templates */

import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { ghosts } from '../content/ghosts.js';
import { items } from '../content/items.js';
import { languages } from '../content/languages.js';
import { folders, scripts as scriptFiles, source } from '../scripts/files.js';
import { renderEntrance, renderSite } from '../scripts/site.js';
import { makeAddress, readAddress } from '../src/js/address.js';
import { attribute } from '../src/templates/html.js';

const pages = renderSite();
const paths = pages.map(function ({ path }) { return path; });
const scripts = readAll('js');
const templates = readAll('templates');
const dossiers = ghosts.length + items.length;

function readAll(folder) {
  return readdirSync(new URL(folder + '/', source)).map(function (name) { return readFileSync(new URL(folder + '/' + name, source), 'utf8'); }).join('\n');
}

function textsIn(value) {
  return typeof value === 'string' ? [value] : Object.values(value).flatMap(textsIn);
}

function findAll(text, pattern) {
  return [...text.matchAll(pattern)].map(function (match) { return match[1]; });
}

/* The file an address leads to, wherever the build publishes its folder */
function sourceOf(inside) {
  const [published, ...rest] = inside.split('/');
  const folder = Object.keys(folders).find(function (name) { return folders[name] === published; });

  return folder && rest.length ? new URL([folder, ...rest].join('/'), source) : null;
}

test('the scripts import only files that exist', function () {
  assert.deepEqual(findAll(scripts, /from '\.\/([^']+)'/g).filter(function (file) { return !existsSync(new URL('js/' + file, source)); }), []);
});

test('the styles load only files that exist', function () {
  assert.deepEqual(findAll(readAll('css'), /url\("\.\.\/([^"]+)"\)/g).filter(function (file) { return !existsSync(new URL(file, source)); }), []);
});

test('the root of the site leads to a page that exists', function () {
  const { path, html } = renderEntrance();
  const [address] = findAll(html, /property="og:url" content="([^"]+)"/g);
  const targets = findAll(html, /(?:url=|<a href=")([^"]+)"/g);
  assert.equal(path, 'index.html');
  assert.equal(targets.length, 2);
  assert.ok(targets.every(function (folder) { return folder + 'index.html' === paths[0] && address.endsWith('/' + folder); }));
});

for (const { code, tab, path, html } of pages) {
  const ids = findAll(html, /\sid="([^"]+)"/g);
  const local = findAll(html, /(?:href|src)="(?!https?:|#)([^"]+)"/g);

  test(path + ': ids are unique and links to them lead somewhere', function () {
    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(findAll(html, /href="#([^"]+)"/g).filter(function (id) { return !ids.includes(id); }), []);
  });

  test(path + ': every ghost and item has its dossier', function () {
    assert.deepEqual([...ghosts, ...items].filter(function ({ id }) { return !ids.includes(id); }), []);
  });

  test(path + ': only its own tab is open', function () {
    assert.deepEqual(findAll(html, /<section id="p-([^"]+)"(?![^>]* hidden)[^>]*>/g), [tab || 'home']);
  });

  test(path + ': the scripts read its address and make the same one', function () {
    const address = new URL(path.replace('index.html', '#demon'), source);
    globalThis.location = address;
    assert.deepEqual(readAddress(), { language: code, page: tab, entry: 'demon' });
    assert.equal(makeAddress(readAddress()), address.href);
  });

  test(path + ': every tab has its page', function () {
    const tabs = findAll(html, /aria-controls="p-([^"]+)"/g);
    assert.deepEqual(tabs.filter(function (name) { return !paths.includes(code + '/' + name + '/index.html'); }), []);
  });

  test(path + ': every element the scripts look up by id is there', function () {
    assert.deepEqual(findAll(scripts, /byId\('([^']+)'\)/g).filter(function (id) { return !ids.includes(id); }), []);
  });

  test(path + ': local files and pages exist', function () {
    const missing = local.filter(function (address) {
      const inside = new URL(address, new URL(path, source)).href.slice(source.href.length);
      const file = sourceOf(inside);

      return !paths.includes(inside + 'index.html') && !(file && existsSync(file));
    });
    assert.deepEqual(missing, []);
  });

  test(path + ': every script and style is asked for at once', function () {
    const styles = readdirSync(new URL('css/', source));
    assert.deepEqual(findAll(html, /rel="modulepreload" href="[^"]+\/([^"/]+)"/g), scriptFiles);
    assert.deepEqual(findAll(html, /rel="stylesheet" href="[^"]+\/([^"/]+)"/g).sort(), styles.sort());
  });

  test(path + ': the lists are drawn before the scripts run', function () {
    assert.equal(findAll(html, /<button class="tile[^"]*" data-id="([^"]+)"/g).length, dossiers);
    assert.equal(findAll(html, /<tr data-id="([^"]+)"/g).length, ghosts.length);
    assert.deepEqual(findAll(html, /id="t-([^"]+)"[^>]* aria-selected="true"/g), tab ? [tab] : []);
    assert.equal(findAll(html, /(role="tab"[^>]* tabindex="0")/g).length, 1);
  });

  test(path + ': nothing is left of the templates', function () {
    assert.doesNotMatch(html, /undefined|\[object|NaN|^,/m);
  });

  test(path + ': the data for the scripts is readable', function () {
    const data = JSON.parse(html.match(/<script type="application\/json" id="data">(.*)<\/script>/)[1]);
    assert.deepEqual([data.titles[tab]], findAll(html, /<title>([^<]+)<\/title>/g));
    assert.deepEqual(Object.keys(data).sort(), ['messages', 'speeds', 'timers', 'titles']);
    assert.deepEqual(findAll(scripts, /messages\.(\w+)/g).filter(function (name) { return !(name in data.messages); }), []);
  });

  test(path + ': every text is used', function () {
    const { page, messages } = languages.find(function (language) { return language.code === code; }).texts;
    const used = new Set(findAll(scripts + templates, /messages\.(\w+)/g));
    assert.deepEqual(Object.keys(messages).filter(function (name) { return !used.has(name); }), []);
    assert.deepEqual(textsIn(page).filter(function (text) { return !html.includes(text) && !html.includes(attribute(text)); }), []);
  });

  test(path + ': the menu leads to the same tab in every other language and marks its own', function () {
    const [menu] = html.match(/<details id="languages">[\s\S]*?<\/details>/);
    const targets = findAll(menu, /\shref="([^"]+)"/g).map(function (address) { return new URL(address + 'index.html', new URL(path, source)).href.slice(source.href.length); });
    assert.deepEqual(targets, pages.filter(function (other) { return other.tab === tab && other.code !== code; }).map(function (other) { return other.path; }));
    assert.deepEqual(findAll(menu, /aria-current="page" lang="([^"]+)"/g), [code]);
  });

  test(path + ': every dossier carries the name the search knows it by', function () {
    assert.equal(findAll(html, /\sdata-original="([^"]+)"/g).length, dossiers);
  });

  /* The menu names every language in its own words */
  if (new Intl.Locale(code).maximize().script !== 'Cyrl') {
    test(path + ': no Cyrillic in a language that does not use it', function () {
      assert.doesNotMatch(html.replace(/(<details id="languages">[\s\S]*?)<ul>[\s\S]*?<\/ul>/, '$1'), /\p{Script=Cyrillic}/u);
    });
  }
}
