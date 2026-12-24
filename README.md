# Phasmophobia Mini-Wiki

[![Site](https://github.com/mrkotbest/phasmophobia-mini-wiki/actions/workflows/site.yml/badge.svg)](https://github.com/mrkotbest/phasmophobia-mini-wiki/actions/workflows/site.yml)

A quick reference for [Phasmophobia](https://store.steampowered.com/app/739630/Phasmophobia/) that you can keep open during a contract.

**Open the site: [English](https://mrkotbest.github.io/phasmophobia-mini-wiki/en/) · [Русский](https://mrkotbest.github.io/phasmophobia-mini-wiki/)**

![Ghost list with the evidence filter](docs/screenshot.png)

## Features

- **Ghosts:** evidence, hunt threshold, traits and ways to identify all 30 ghosts, as cards or as a table
- **Evidence filter:** mark evidence as found or ruled out and see which ghosts still match
- **Comparison:** two ghosts side by side, with the differences highlighted
- **Hunt timers:** incense, blinded ghost and the time between hunts, with a beep at every stage
- **Speed by footsteps:** tap along with the steps to see which ghosts move that fast
- **Items and cursed possessions:** what each one does and how its tiers differ
- **Search** across everything

Marks and settings are kept in your browser and shared between the languages. The site has no accounts, analytics or cookies. Fonts, pictures and sounds are loaded from Google Fonts and the Phasmophobia Wiki.

## Run it locally

You need Node.js 22 or newer and any static file server; the example uses Python. There are no packages to install.

```sh
git clone https://github.com/mrkotbest/phasmophobia-mini-wiki.git
cd phasmophobia-mini-wiki
npm run build
python -m http.server 8000 --directory dist
```

Then open <http://localhost:8000>. Opening the file with a double click does not, because browsers block script modules there.

`npm test` checks the content and the built pages.

## Structure

```
content/          facts, the same in every language
content/<code>/   texts in one language
src/templates/    turn facts and texts into a page
src/js/           one module per feature, wired together in main.js
src/css/          one file per part of the page
src/assets/       icons
scripts/          the build
tests/            checks of the content and the pages
```

The build writes one ready page per language to `dist/`, so the texts are readable even without scripts. Every push to `main` is tested, built and published to GitHub Pages.

## Contributing

Corrections and translations are welcome. [Open an issue](https://github.com/mrkotbest/phasmophobia-mini-wiki/issues/new/choose) or see [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

Made by [ChSV](https://steamcommunity.com/id/mrkotbest1995/) together with [Claude](https://claude.com).

The texts are based on the [Phasmophobia Wiki](https://phasmophobia.fandom.com), whose content is available under [CC BY-SA](https://www.fandom.com/licensing). Pictures and sounds are loaded from the wiki and belong to their owners.

This is an unofficial fan project, not affiliated with Kinetic Games.
