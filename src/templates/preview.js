/* What the page tells others about itself: its address, and what a messenger shows under a link */

import { attribute, join } from './html.js';

export function preview({ title, description, address, folders, site }) {
  return join([
    `<meta name="description" content="${attribute(description)}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${attribute(title)}">`,
    `<meta property="og:description" content="${attribute(description)}">`,
    `<meta property="og:url" content="${address}">`,
    `<meta property="og:image" content="${site.address}${folders.assets}/apple-touch-icon.png">`,
    `<link rel="canonical" href="${address}">`
  ]);
}
