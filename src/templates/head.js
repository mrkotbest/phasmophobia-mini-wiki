import { attribute, join } from './html.js';

/* The order matters: narrow screens override the rest */
const styles = ['base', 'controls', 'layout', 'home', 'evidence', 'tiles', 'comparison', 'hunt', 'dossier', 'flashlight', 'responsive'];

export function head({ page, language, root, site, versions }) {
  const own = versions.find(function (version) { return version.code === language.code; });
  const description = attribute(page.description);

  return join([
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${site.name}</title>`,
    `<meta name="description" content="${description}">`,
    '<meta name="theme-color" content="#161c1d">',
    '<meta name="format-detection" content="telephone=no">',
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${attribute(site.name)}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${own.address}">`,
    `<meta property="og:image" content="${site.address}assets/apple-touch-icon.png">`,
    `<link rel="canonical" href="${own.address}">`,
    versions.map(function ({ code, address }) { return `<link rel="alternate" hreflang="${code}" href="${address}">`; }),
    `<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${root}assets/apple-touch-icon.png">`,
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<!-- Loaded aside, so that a slow network never holds the page back -->',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600&family=PT+Sans:ital,wght@0,400;0,700;1,400&display=swap" media="print" onload="this.media=\'all\'">',
    styles.map(function (name) { return `<link rel="stylesheet" href="${root}css/${name}.css">`; }),
    `<noscript><link rel="stylesheet" href="${root}css/noscript.css"></noscript>`,
    `<script type="module" src="${root}js/main.js"></script>`,
    '</head>'
  ]);
}
