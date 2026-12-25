import { byId, hasModifier } from './dom.js';
import { createMemory } from './memory.js';
import { createCatalog } from './catalog.js';
import { createPages } from './pages.js';
import { createSounds } from './sounds.js';
import { createDossier } from './dossier.js';
import { createSearch } from './search.js';
import { createEvidenceFilter } from './evidence-filter.js';
import { createGhostViews } from './ghost-views.js';
import { createTimers } from './timers.js';
import { createSpeedMeter } from './speed-meter.js';
import { createFlashlight } from './flashlight.js';
import { createMascot } from './mascot.js';
import { createLanguages } from './languages.js';

const memory = createMemory();
const catalog = createCatalog();
const pages = createPages();
const sounds = createSounds(catalog);
const dossier = createDossier(catalog, sounds);
const evidenceFilter = createEvidenceFilter(catalog, memory);
const timers = createTimers(pages, memory);
const speedMeter = createSpeedMeter(catalog, evidenceFilter, dossier, memory);
createSearch(catalog, pages, dossier);
createGhostViews(catalog, evidenceFilter);
createFlashlight(dossier);
createMascot();
createLanguages();

document.addEventListener('keydown', function (event) {
  if (event.repeat || hasModifier(event) || event.target.matches('input[type=search]'))
    return;

  /* A focused list picks its options by digits */
  if (event.code.startsWith('Digit') && !event.target.matches('select'))
    timers.startByNumber(Number(event.code.slice(5)));
  if (event.code === 'KeyT' && pages.shown === byId('p-hunt') && !dossier.isOpen)
    speedMeter.tap();
});

evidenceFilter.onChange(speedMeter.refresh);
evidenceFilter.refresh();
history.scrollRestoration = 'manual';
pages.open(byId('p-home'), 0);
