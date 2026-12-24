# Web Developer Roadmap for Pakistan: free step-by-step plan from HTML to Laravel and freelancing

Web Developer Roadmap for Pakistan is a free, open-source learning plan for beginners in Pakistan that takes you step by step through HTML, CSS, JavaScript, React or Vue, PHP, MySQL, Laravel, DevOps basics and freelancing. Every stage has free learning resources, a clear milestone and practical projects with a Pakistani touch (PKR, Urdu and RTL, cash on delivery, cPanel hosting), and an interactive checklist tracks your progress. Built by [Muhammad Asim Saleem](https://www.asimsaleem.dev).

**Live checklist: https://asimcreative.github.io/web-dev-roadmap-pakistan/** · **Read on GitHub:** [ROADMAP.md](ROADMAP.md) · Run it locally: `git clone https://github.com/asimcreative/web-dev-roadmap-pakistan.git && cd web-dev-roadmap-pakistan && npm start`

[![CI](https://github.com/asimcreative/web-dev-roadmap-pakistan/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/web-dev-roadmap-pakistan/actions/workflows/ci.yml) [![Live demo](https://img.shields.io/badge/demo-live-0b6b3a.svg)](https://asimcreative.github.io/web-dev-roadmap-pakistan/) [![Stages: 9](https://img.shields.io/badge/stages-9-success.svg)](ROADMAP.md) [![Checklist items: 94](https://img.shields.io/badge/checklist-94%20items-blue.svg)](ROADMAP.md) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Web Developer Roadmap for Pakistan: progress ring, stage links and the Foundations stage with topics, free resources and a milestone](docs/screenshot.png)

> **Tip:** Ye roadmap ek saal ka plan hai agar aap roz taqreeban do ghante dete hain. Jaldi mat karein, har stage ka project khud banayein, aur GitHub par roz commit karein.

## Why this roadmap

Most roadmaps are long lists of technologies. This one is a **plan**: it tells you what to learn, in which order, where to learn it for free, what you should be able to do at the end of each stage, and what to build to prove it. It is written for the Pakistani market, where PHP and Laravel jobs are common, many clients use cPanel shared hosting, most users browse on mobile, and freelancing is a real career path.

## Features

- **9 stages, 94 checklist items**: topics to learn and projects to build, from your first Git commit to your first client.
- **Free resources only** for every stage: MDN, web.dev, javascript.info, the Laravel and PHP docs, free Laracasts series, free books and practice games.
- **Milestones**: a clear "you can now..." goal so you know when to move on.
- **Projects with a Pakistani touch**: restaurant page with PKR prices and WhatsApp ordering, bilingual English and Urdu page, PKR expense tracker, school fee database, clinic booking, online store with cash on delivery, cPanel and VPS deployments.
- **Interactive checklist**: progress saved in your browser (localStorage), per-stage progress bars, "next up" hint, hide completed items, export and import a backup, light and dark themes. No account, no tracking.
- **Readable without JavaScript**: [ROADMAP.md](ROADMAP.md) is built from the same data.

## The stages

| # | Stage | Time | You will be able to |
| --- | --- | --- | --- |
| 1 | [Foundations](ROADMAP.md#stage-1-foundations) | 2-3 weeks | Explain how the web works, use the terminal, push to GitHub |
| 2 | [HTML and CSS](ROADMAP.md#stage-2-html-and-css) | 4-6 weeks | Build responsive, accessible pages in English and Urdu |
| 3 | [JavaScript](ROADMAP.md#stage-3-javascript) | 6-8 weeks | Build interactive pages that load data from APIs |
| 4 | [Frontend Framework](ROADMAP.md#stage-4-frontend-framework) | 4-6 weeks | Build and deploy a React or Vue app with TypeScript |
| 5 | [PHP](ROADMAP.md#stage-5-php) | 4-6 weeks | Write secure, object-oriented PHP with Composer |
| 6 | [Databases](ROADMAP.md#stage-6-databases) | 3-4 weeks | Design MySQL schemas, write joins, add indexes, restore backups |
| 7 | [Laravel](ROADMAP.md#stage-7-laravel) | 8-10 weeks | Build tested Laravel apps with auth, APIs and queues |
| 8 | [DevOps Basics](ROADMAP.md#stage-8-devops-basics) | 3-4 weeks | Deploy to cPanel or a VPS with SSL, backups and CI |
| 9 | [Freelancing and Career](ROADMAP.md#stage-9-freelancing-and-career) | Ongoing | Win your first client or job with a real portfolio |

## How to use it

1. Open the [live checklist](https://asimcreative.github.io/web-dev-roadmap-pakistan/) and bookmark it.
2. Work through one stage at a time. Tick topics as you learn them and projects as you finish them.
3. Push every project to GitHub, even small ones. By stage 9 your GitHub profile is your portfolio.
4. Use **Export** now and then to keep a backup of your progress, or to move it to another browser.

Your progress is stored only in your browser's localStorage. Clearing site data removes it, so export a backup if it matters to you.

## Run it locally

```bash
git clone https://github.com/asimcreative/web-dev-roadmap-pakistan.git
cd web-dev-roadmap-pakistan
npm start            # http://127.0.0.1:8080 (HOST=0.0.0.0 opens it to your network)
```

Browsers block `fetch()` on `file://` URLs, so use the small built-in server instead of opening `index.html` directly. There are no dependencies to install.

## Development

```bash
npm install          # once, for jsdom (the page script is tested in it)
npm test             # data validation, progress logic, Markdown sync, page checks
npm run build        # rebuild ROADMAP.md from data/roadmap.json
npm run links        # check every resource link (needs internet access)
```

```text
data/roadmap.json     all content: stages, topics, resources, milestones, projects
ROADMAP.md            Markdown version, built from the JSON
index.html            interactive checklist (GitHub Pages)
js/progress.js        progress logic: storage, stats, next up, export and import (pure, unit tested)
js/app.js             rendering and browser wiring
css/styles.css        light and dark themes, mobile first
scripts/              local server, Markdown builder, link checker
tests/                node:test suites
docs/screenshot.png   preview image for the README and social cards
```

## Contributing

Suggestions are welcome, especially better free resources and project ideas from Pakistani developers.

1. Edit `data/roadmap.json`. Keep ids stable (`stage-id/short-slug`): renaming an id resets that item for everyone who ticked it.
2. Resources must be free (or have a free tier that covers the topic), use `https://`, and have no tracking parameters.
3. Run `npm run build`, then `npm test`.
4. Open a pull request explaining why the change helps learners.

## FAQ

### Should I learn React or Vue?

Either is fine. React has more job posts; Vue is very common with Laravel. Pick one in stage 4 and stick with it until you have built two projects.

### Why PHP and Laravel instead of only JavaScript?

PHP and Laravel are in high demand in Pakistani software houses and with international freelance clients, and most shared hosting runs PHP. Stages 1 to 4 give you JavaScript skills too, so you keep both doors open.

### I already know HTML and CSS. Can I skip ahead?

Yes. Tick the items you already know (or use "Mark whole stage as done") and start where it gets new for you.

### Are the time estimates realistic?

They assume about two hours of focused study a day. Faster or slower is fine. Finishing the projects matters more than the calendar.

### Does the checklist send my data anywhere?

No. There are no analytics or trackers. Progress stays in your browser unless you export it.

## License

[MIT](LICENSE). Linked resources belong to their authors; this roadmap is not affiliated with any of them.

---

Built by [Asim Saleem](https://www.asimsaleem.dev), a Laravel developer in Karachi. If this roadmap helps you, star the repo so other learners can find it.
