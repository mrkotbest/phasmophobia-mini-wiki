/* Builds the site into dist */

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { folders, source } from './files.js';
import { renderEntrance, renderSite } from './site.js';

const target = new URL('../dist/', import.meta.url);
const pages = [renderEntrance(), ...renderSite()];

rmSync(target, { recursive: true, force: true });
for (const [folder, published] of Object.entries(folders)) {
  cpSync(new URL(folder, source), new URL(published, target), { recursive: true });
}
for (const { path, html } of pages) {
  const file = new URL(path, target);
  mkdirSync(new URL('.', file), { recursive: true });
  writeFileSync(file, html);
  console.log('dist/' + path);
}
