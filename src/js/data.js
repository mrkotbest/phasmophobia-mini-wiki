/* What the build left in the page for the scripts */

import { byId } from './dom.js';

export const { messages, titles, timers, speeds } = JSON.parse(byId('data').textContent);
