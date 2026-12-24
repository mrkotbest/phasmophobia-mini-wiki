/* Builds the site into dist */

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { renderSite } from './site.js';

const source = new URL('../src/', import.meta.url);
const target = new URL('../dist/', import.meta.url);
const pages = renderSite();

rmSync(target, { recursive: true, force: true });
for (const folder of ['assets/', 'css/', 'js/']) {
  cpSync(new URL(folder, source), new URL(folder, target), { recursive: true });
}
for (const { path, html } of pages) {
  const file = new URL(path, target);
  mkdirSync(new URL('.', file), { recursive: true });
  writeFileSync(file, html);
  console.log('dist/' + path);
}
