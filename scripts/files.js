/* The files of the site and the folders they are published in */

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

export const source = new URL('../src/', import.meta.url);

function list(folder) {
  return readdirSync(new URL(folder + '/', source)).sort();
}

/* The name changes with the contents: after a release a browser never mixes a new page with old files */
function stamp(folder) {
  const hash = createHash('sha256');
  for (const name of list(folder)) {
    hash.update(name);
    hash.update(readFileSync(new URL(folder + '/' + name, source)));
  }

  return folder + '-' + hash.digest('hex').slice(0, 8);
}

export const folders = { assets: 'assets', css: stamp('css'), fonts: 'fonts', js: stamp('js') };
export const scripts = list('js');
