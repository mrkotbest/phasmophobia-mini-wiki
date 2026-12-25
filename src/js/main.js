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
import { createNavigation } from './navigation.js';

const memory = createMemory();
const catalog = createCatalog();
const pages = createPages();
const sounds = createSounds();
const dossier = createDossier(catalog, sounds);
const evidenceFilter = createEvidenceFilter(catalog, memory);
const timers = createTimers(pages, memory);
const speedMeter = createSpeedMeter(catalog, dossier, memory);
createSearch(catalog, pages, dossier);
createGhostViews(catalog, evidenceFilter);
createFlashlight(dossier);
createMascot();
createLanguages();

document.addEventListener('keydown', function (event) {
  if (event.repeat || hasModifier(event) || event.target.matches('input[type=search]'))
    return;

  /* The list of speeds picks its options by digits */
  if (event.code.startsWith('Digit') && event.target !== byId('pace'))
    timers.startByNumber(Number(event.code.slice(5)));
  if (event.code === 'KeyT' && pages.shown === byId('p-hunt') && !dossier.isOpen)
    speedMeter.tap();
});

createNavigation(catalog, pages, dossier);
