/* The whole page in one language */

import { ghosts } from '../../content/ghosts.js';
import { ordinarySpeed, timers } from '../../content/hunt.js';
import { items } from '../../content/items.js';
import { dialog } from './dialog.js';
import { ghostsSection } from './ghosts-section.js';
import { head } from './head.js';
import { header } from './header.js';
import { join, json, link } from './html.js';
import { huntSection } from './hunt-section.js';
import { cursedSection, itemsSection } from './items-section.js';
import { basicsSection, homeSection, searchSection, withoutScripts } from './sections.js';

function pair(facts, texts) {
  return facts.map(function (entry) { return { facts: entry, texts: texts[entry.id] }; });
}

function sortByName(entries, code) {
  const collator = new Intl.Collator(code);

  return entries.toSorted(function (a, b) { return collator.compare(a.texts.name, b.texts.name); });
}

/* What the scripts need besides the page itself */
function scriptData({ texts }) {
  const { page, messages } = texts;
  const ordinary = { ...ordinarySpeed, text: page.ghosts.ordinarySpeed };

  return {
    messages: { ...messages, evidence: page.ghosts.evidence, threshold: page.ghosts.threshold },
    timers: timers.map(function (timer) { return { ...timer, title: page.timers[timer.id].short }; }),
    speeds: Object.fromEntries(ghosts.map(function ({ id, speed }) { return [id, { ...ordinary, ...speed, text: texts.ghosts[id].speed ?? ordinary.text }]; }))
  };
}

/* Versions are the same page in every language; root leads from the page to the root of the site */
export function renderPage({ language, versions, originals, root, site }) {
  const { texts, code } = language;
  const { page } = texts;
  const context = { page, language, versions, originals, root, site };
  const itemTexts = pair(items, texts.items);

  return join([
    '<!DOCTYPE html>',
    `<html lang="${code}">`,
    head(context),
    '<body>',
    header(context),
    '<main class="wrap">',
    withoutScripts(context),
    homeSection(context),
    basicsSection(context),
    searchSection(context),
    ghostsSection(sortByName(pair(ghosts, texts.ghosts), code), context),
    huntSection(context),
    itemsSection(itemTexts, context),
    cursedSection(itemTexts, context),
    '</main>',
    '<footer class="foot">',
    `<div class="wrap">${page.source}: ${link(site.source, new URL(site.source).host)}, ${page.sourceDate}</div>`,
    '</footer>',
    '<div id="strip"></div>',
    dialog(context),
    '<div id="darkness" hidden></div>',
    `<script type="application/json" id="data">${json(scriptData(language))}</script>`,
    '</body>',
    '</html>'
  ]) + '\n';
}
