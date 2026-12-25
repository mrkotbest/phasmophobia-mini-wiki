/* Address: <language>/<tab>/#<dossier> under the root of the site, the home page has no tab.
   The build lays the pages out by the same rule */

/* The page address changes without a reload, the place of the scripts does not */
const site = new URL('../', import.meta.url);

export function folderOf({ language, page }) {
  return language + '/' + (page && page + '/');
}

/* The language comes from the address too: a translating browser rewrites the one in the markup */
export function readAddress() {
  const [language, page = ''] = location.pathname.slice(site.pathname.length).split('/');

  return { language, page, entry: location.hash.slice(1) };
}

export function makeAddress(place) {
  const address = new URL(folderOf(place), site);
  address.hash = place.entry;

  return address.href;
}
