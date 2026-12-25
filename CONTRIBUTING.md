# Contributing

Run `npm test` after an edit. It reports a missing translation, an unknown name, a broken link or a table row of the wrong length.

## Fix a text or a number

Texts are in `content/<code>/ghosts.js` and `items.js`, one entry per ghost and item. Update every language. What does not depend on the language is stored once:

| File | Contents |
|---|---|
| `content/ghosts.js` | Evidence, hunt thresholds, speeds, pictures and sounds |
| `content/items.js` | Groups, pictures, sounds, chances of the Tarot cards |
| `content/evidence.js` | The kinds of evidence and their order |
| `content/hunt.js` | Timers, difficulties, the Blood Moon, the speed of an ordinary ghost |
| `content/site.js` | Address, authors and source of the texts |

Everything else on the page, such as headings and buttons, is in `content/<code>/interface.js`. A text may hold simple HTML: a link to another dossier is `<a href="#demon">`.

Texts are about the game only and stay short. Use the terms of the game itself.

## Add a ghost or an item

1. Add its facts to `content/ghosts.js` or `content/items.js`. The `id` is the English name in lower case with hyphens. Ghosts are sorted by name on their own; items keep the order of the file.
2. Add its texts under the same `id` in every language.

| Fact | Meaning |
|---|---|
| `group` | Section of an item: `evidence`, `protection`, `search`, `support` or `cursed` |
| `always` | Evidence that is given even when the game hides the rest |
| `fake` | Evidence the ghost only imitates |
| `sanity` | Hunt thresholds in percent, drawn on the bar |
| `speed` | Only for a ghost that does not move like an ordinary one: ranges in metres per second while it walks (`base`) and chases (`chase`). Needs a `speed` text in every language |
| `photo`, `sounds`, `picture` | What follows `images/` in the address of a file on the wiki, without `/revision/latest` but with the `?cb=…` ending |

Without a `photo` the first letter of the name is shown. `tracks` in the texts is a list of names, or one name when the sounds are only told apart by number.

## Add a language

1. Copy `content/en` to a folder named by the [language code](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes), for example `content/de`, and translate it. Keep the ids, the keys, the links and the words in braces.
2. In `interface.js`, list the plural forms of `messages.ghosts` that the language needs: `one`, `few`, `many`, `other`.
3. Import it in `content/languages.js` and add it to the end of the list: the root of the site leads to the first language.

The pages, their addresses (`/de/`, `/de/ghosts/`), the language menu in the header, the order of ghosts and the number format follow from that.

The fonts hold Western European and Cyrillic letters. A language with other letters needs their font files in `src/fonts/`, `src/css/fonts.css` and `src/templates/head.js`.

## Code style

- No dependencies
- One feature per module in `src/js`, with a single `create…` function that keeps its state inside; shared helpers are plain functions
- No visible text in `src`: it belongs to `content/<code>/interface.js`
- `function` instead of arrow functions; loops always in braces
- A comment only where the code cannot explain itself

## Commits

One line, `type: short description`, for example `fix: correct the hunt threshold of the Demon`.
