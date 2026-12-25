/* Pieces of markup shared by the templates */

export function join(parts) {
  return parts.flat(Infinity).filter(Boolean).join('\n');
}

export function attribute(text) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

/* Inside a script tag only an opening bracket could end the data early */
export function json(value) {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}

/* The section of a tab, only the opened one is seen from the start */
export function openPanel(name, tab) {
  return `<section id="p-${name}" role="tabpanel" aria-labelledby="t-${name}"${name === tab ? '' : ' hidden'}>`;
}

export function link(address, text) {
  return `<a href="${attribute(address)}" target="_blank" rel="noopener">${text}</a>`;
}

/* The wiki keeps a file under its path and gives it out in any width */
export function media(file, width) {
  const [path, version] = file.split('?');
  const scale = width ? `/scale-to-width-down/${width}` : '';

  return `https://static.wikia.nocookie.net/phasmophobia/images/${path}/revision/latest${scale}?${version}`;
}

/* A tile and its dossier ask for the same width, so the browser loads the picture once */
export function picture(photo, name) {
  return `<img loading="lazy" decoding="async" src="${attribute(media(photo, 320))}" alt="${attribute(name)}">`;
}
