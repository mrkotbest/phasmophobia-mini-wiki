/* Text and numbers in the language of the page */

import { readAddress } from './address.js';

const { language } = readAddress();
const numbers = new Intl.NumberFormat(language, { maximumFractionDigits: 2, useGrouping: false });
const plurals = new Intl.PluralRules(language);

/* The search ignores case, accents and the kind of apostrophe. The length stays the same: excerpts are cut by position */
export function plain(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replaceAll('’', '\'');
}

export function decimal(value) {
  return numbers.format(value);
}

export function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, function (place, name) { return values[name] ?? place; });
}

export function countOf(forms, count) {
  return fill(forms[plurals.select(count)], { count });
}
