import { itemGroups } from '../../content/items.js';
import { itemArticle } from './article.js';
import { join, openPanel } from './html.js';
import { tiles } from './tiles.js';

function dossiers(items, group, context) {
  const own = items.filter(function ({ facts }) { return facts.group === group; });

  return [tiles(own, context.page), own.map(function ({ facts, texts }) { return itemArticle(facts, texts, context); })];
}

export function itemsSection(items, context) {
  const { page, tab } = context;

  return join([
    openPanel('items', tab),
    `<noscript><h2>${page.tabs.items}</h2></noscript>`,
    itemGroups.map(function (group) { return [`<h2 class="group">${page.itemGroups[group]}</h2>`, dossiers(items, group, context)]; }),
    '</section>'
  ]);
}

export function cursedSection(items, context) {
  const { page, tab } = context;

  return join([
    openPanel('cursed', tab),
    `<h2>${page.cursed.title}</h2>`,
    page.cursed.leads.map(function (text) { return `<p class="lead">${text}</p>`; }),
    dossiers(items, 'cursed', context),
    '</section>'
  ]);
}
