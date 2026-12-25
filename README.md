# Phasmophobia Mini-Wiki

[![Site](https://github.com/mrkotbest/phasmophobia-mini-wiki/actions/workflows/site.yml/badge.svg)](https://github.com/mrkotbest/phasmophobia-mini-wiki/actions/workflows/site.yml)

A quick reference for [Phasmophobia](https://store.steampowered.com/app/739630/Phasmophobia/) that you can keep open during a contract. In English and Russian.

## Features

- **Ghosts:** evidence, hunt threshold, traits and ways to identify all 30 ghosts, as cards or as a table
- **Evidence filter:** mark evidence as found or ruled out and see which ghosts still match
- **Comparison:** two ghosts side by side, with the differences highlighted
- **Hunt timers:** incense, blinded ghost and the time between hunts, with a beep at every stage; the screen stays on while one runs
- **Speed by footsteps:** tap along with the steps to see which ghosts move that fast, at any difficulty and under a Blood Moon
- **Items and cursed possessions:** what each one does and how its tiers differ
- **Search** across everything
- **Flashlight mode** that leaves only a spot of light on the page

Marks and settings are kept in your browser and shared between the languages. The site has no accounts, analytics or cookies. Pictures and sounds are loaded from the servers of the Phasmophobia Wiki, which see your IP address, as does GitHub, where the site is hosted.

## Run it locally

You need Node.js 22 or newer and any static file server; the example uses Python. There are no packages to install.

```sh
git clone https://github.com/mrkotbest/phasmophobia-mini-wiki.git
cd phasmophobia-mini-wiki
npm run build
python -m http.server 8000 --directory dist
```

Then open <http://localhost:8000>. Opening the file with a double click does not work, because browsers block script modules there.

`npm test` checks the content and the built pages.

## Structure

```
content/          facts, the same in every language
content/<code>/   texts in one language
src/templates/    turn facts and texts into a page
src/js/           one module per feature, wired together in main.js;
                  address.js and clock.js also serve the build
src/css/          one file per part of the page
src/fonts/        fonts and their licences
src/assets/       icons
scripts/          the build
tests/            checks of the content and the pages
```

The build writes a ready page for every tab in every language to `dist/`, so the texts are readable even without scripts. The scripts switch the tabs without a reload and keep the address in step: `/ru/ghosts/` is a tab, `/ru/ghosts/#demon` a dossier. The folders of styles and scripts are named by their contents, so a new page never meets old files in the cache of a browser. Every push to `main` is tested, built and published to GitHub Pages.

## Contributing

Corrections and translations are welcome. [Open an issue](https://github.com/mrkotbest/phasmophobia-mini-wiki/issues/new/choose) or see [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

Made by [ChSV](https://steamcommunity.com/id/mrkotbest1995/) together with [Claude](https://claude.com).

The texts are based on the [Phasmophobia Wiki](https://phasmophobia.fandom.com), whose content is available under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/); they are translated, shortened and rewritten. Pictures and sounds are loaded from the wiki and belong to their owners.

The fonts are [Oswald](https://github.com/googlefonts/OswaldFont) and [PT Sans](https://fonts.google.com/specimen/PT+Sans).

This is an unofficial fan project, not affiliated with or endorsed by Kinetic Games.

## License

The code is available under the [MIT License](LICENSE). It does not cover:

- the texts in `content/`, which are based on the wiki and stay under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)
- the fonts in `src/fonts/`, which are under the SIL Open Font License 1.1
- the pictures and sounds, which belong to their owners
