import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const html = read('index.html');
const app = read('js/app.js');
const CANONICAL = 'https://asimcreative.github.io/web-dev-roadmap-pakistan/';

test('page has the SEO basics', () => {
  assert.match(html, /<html lang="en"/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  assert.ok(title.length >= 30 && title.length <= 90, `title length ${title.length}`);
  const description = html.match(/<meta name="description" content="([^"]+)">/)[1];
  assert.ok(description.length >= 120 && description.length <= 230, `description length ${description.length}`);
  assert.ok(html.includes(`<link rel="canonical" href="${CANONICAL}">`));
  assert.ok(html.includes(`<meta property="og:url" content="${CANONICAL}">`));
  for (const property of ['og:title', 'og:description', 'og:type', 'og:image']) {
    assert.match(html, new RegExp(`<meta property="${property}" content="[^"]+">`), property);
  }
  assert.doesNotThrow(() => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]));
});

test('no CDNs or trackers: scripts, styles and images load from relative paths', () => {
  const assets = [...html.matchAll(/<(?:script|link|img)\b[^>]*?\b(?:src|href)="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((url) => !/^https:\/\/asimcreative\.github\.io\//.test(url));
  assert.ok(assets.length >= 3);
  for (const url of assets) {
    assert.ok(!/^(https?:)?\/\//.test(url), `external asset ${url}`);
    assert.ok(!url.startsWith('/'), `absolute path ${url} breaks on GitHub Pages`);
    assert.ok(existsSync(new URL(`../${url}`, import.meta.url)), `missing file ${url}`);
  }
  assert.ok(!/googletagmanager|google-analytics|facebook\.net|cdn\./i.test(html));
});

test('the page credits the author and links the repository', () => {
  assert.ok(html.includes('Built by <a href="https://www.asimsaleem.dev">Asim Saleem</a>'));
  assert.ok(html.includes('href="https://github.com/asimcreative/web-dev-roadmap-pakistan"'));
  assert.ok(existsSync(new URL('../.nojekyll', import.meta.url)));
});

test('every element id used by app.js exists in index.html', () => {
  const ids = new Set([...app.matchAll(/\$\('#([\w-]+)'\)/g)].map((match) => match[1]));
  assert.ok(ids.size >= 8);
  for (const id of ids) {
    if (id === 'all-done') continue; // created by app.js
    assert.ok(html.includes(`id="${id}"`), `#${id} is missing from index.html`);
  }
});

test('the stage template has every class app.js fills in', () => {
  const template = html.match(/<template id="stage-template">([\s\S]*?)<\/template>/)[1];
  const classes = [...app.matchAll(/\$\('\.([\w-]+)', (?:node|section)\)/g)].map((match) => match[1]);
  assert.ok(classes.length >= 8);
  for (const name of new Set(classes)) assert.match(template, new RegExp(`class="[^"]*\\b${name}\\b`), `.${name}`);
});

test('accessibility basics', () => {
  assert.ok(html.includes('class="skip-link" href="#stages"'));
  assert.ok(html.includes('role="status" aria-live="polite"'));
  for (const match of html.matchAll(/<img\b[^>]*>/g)) assert.match(match[0], /\balt="/, match[0]);
  for (const match of html.matchAll(/<button\b[^>]*>/g)) assert.match(match[0], /type="button"/, match[0]);
  assert.match(read('css/styles.css'), /:focus-visible/);
  assert.match(read('css/styles.css'), /prefers-reduced-motion/);
});

test('both themes are defined', () => {
  const css = read('css/styles.css');
  assert.match(css, /:root \{/);
  assert.match(css, /\[data-theme='dark'\] \{/);
});
