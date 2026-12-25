import { join } from './html.js';
import { preview } from './preview.js';

/* The order matters: narrow screens override the rest */
const styles = ['fonts', 'base', 'controls', 'layout', 'home', 'evidence', 'tiles', 'comparison', 'hunt', 'dossier', 'flashlight', 'responsive'];
const fonts = ['oswald-600', 'pt-sans-400', 'pt-sans-700'];

/* Latin letters are on every page, the name of the game is written in them */
function fontFiles(code) {
  const alphabets = new Intl.Locale(code).maximize().script === 'Cyrl' ? ['latin', 'cyrillic'] : ['latin'];

  return alphabets.flatMap(function (alphabet) { return fonts.map(function (font) { return font + '-' + alphabet + '.woff2'; }); });
}

/* Fonts and scripts are asked for at once instead of being found one through another */
function early({ language, root, folders, scripts }) {
  return [
    fontFiles(language.code).map(function (file) { return `<link rel="preload" href="${root}${folders.fonts}/${file}" as="font" type="font/woff2" crossorigin>`; }),
    scripts.map(function (file) { return `<link rel="modulepreload" href="${root}${folders.js}/${file}">`; })
  ];
}

export function head(context) {
  const { page, language, tab, titles, root, folders, site, versions } = context;
  const own = versions.find(function (version) { return version.code === language.code; });

  return join([
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${titles[tab]}</title>`,
    '<meta name="theme-color" content="#161c1d">',
    '<meta name="format-detection" content="telephone=no">',
    preview({ title: titles[tab], description: page.description, address: own.address, folders, site }),
    versions.map(function ({ code, address }) { return `<link rel="alternate" hreflang="${code}" href="${address}">`; }),
    `<link rel="alternate" hreflang="x-default" href="${site.address}">`,
    `<link rel="icon" href="${root}${folders.assets}/icon.svg" type="image/svg+xml">`,
    `<link rel="apple-touch-icon" href="${root}${folders.assets}/apple-touch-icon.png">`,
    styles.map(function (name) { return `<link rel="stylesheet" href="${root}${folders.css}/${name}.css">`; }),
    `<noscript><link rel="stylesheet" href="${root}${folders.css}/noscript.css"></noscript>`,
    early(context),
    `<script type="module" src="${root}${folders.js}/main.js"></script>`,
    '</head>'
  ]);
}
