import { itemArticle } from './article.js';
import { join } from './html.js';

const groups = ['evidence', 'protection', 'search', 'support'];

function articles(items, group, context) {
  return items.filter(function ({ facts }) { return facts.group === group; }).map(function ({ facts, texts }) { return itemArticle(facts, texts, context); });
}

export function itemsSection(items, context) {
  const { page } = context;

  return join([
    '<section id="p-items" role="tabpanel" aria-labelledby="t-items" hidden>',
    `<noscript><h2>${page.tabs.items}</h2></noscript>`,
    groups.map(function (group) { return [`<h2 class="group">${page.itemGroups[group]}</h2>`, articles(items, group, context)]; }),
    '</section>'
  ]);
}

export function cursedSection(items, context) {
  const { page } = context;

  return join([
    '<section id="p-cursed" role="tabpanel" aria-labelledby="t-cursed" hidden>',
    `<h2>${page.cursed.title}</h2>`,
    page.cursed.leads.map(function (text) { return `<p class="lead">${text}</p>`; }),
    articles(items, 'cursed', context),
    '</section>'
  ]);
}
