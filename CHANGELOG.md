# Changelog

All notable changes to this project are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## Unreleased

### Fixed

- With "Hide completed" on, the stage links at the top did nothing for a finished stage, and a shared link to it did not show it. A followed link now shows that stage.

### Security

- `npm start` listened on all network interfaces and served every file in the folder, so anyone on the same network could read the repository, `.git` included. It now listens on `127.0.0.1` (`HOST=0.0.0.0` opts in to network access) and never serves paths with a dot segment. New tests cover both.

## 1.0.1 - 2026-12-21

### Fixed

- Importing a JSON file whose items are all unknown to the roadmap (for example the wrong file) now shows an error and keeps your progress, instead of silently replacing it with nothing.
- With the checklist open in two tabs, ticking an item in one tab undid what was ticked in the other. Open tabs now follow each other, so no progress is lost.
- Keyboard: with "Hide completed" on, ticking an item or marking a whole stage as done hides it, and the focus was lost, so Tab started again at the top of the page. The focus now moves to the next open item.

## 1.0.0 - 2026-12-16

### Added

- Nine-stage roadmap for web developers in Pakistan: foundations, HTML and CSS, JavaScript, a frontend framework, PHP, databases, Laravel, DevOps basics, and freelancing and career.
- 94 checklist items (topics and projects), 67 free resources, a milestone and a Roman Urdu tip for every stage.
- Project ideas with a Pakistani focus: PKR prices and totals, Urdu and right-to-left pages, cash on delivery, CNIC and mobile validation, cPanel and VPS deployment.
- Interactive checklist on GitHub Pages with progress in localStorage, per-stage progress, a next-up hint, hide completed, export, import and reset, and light and dark themes.
- `ROADMAP.md` built from `data/roadmap.json` with `npm run build`.
- `npm test`: data validation, progress logic, Markdown sync and page checks. `npm run links` checks resource links online.
