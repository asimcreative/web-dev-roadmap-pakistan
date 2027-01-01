import { after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { STORAGE_KEY } from '../js/progress.js';

// Runs the real page script against index.html in jsdom.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const { window } = new JSDOM(read('index.html'), { url: 'https://example.com/' });
const { document, localStorage } = window;
const globals = { window, document, localStorage, location: window.location, Node: window.Node };
for (const [name, value] of Object.entries(globals)) {
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}
globalThis.fetch = async () => ({ ok: true, json: async () => JSON.parse(read('data/roadmap.json')) });
await import('../js/app.js');
while (!document.querySelector('input[data-item]')) await new Promise((resolve) => setTimeout(resolve, 5));
after(() => window.close());

const boxes = () => [...document.querySelectorAll('input[data-item]')];
const saved = () => JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');

/** What the browser does when another tab of the site writes to localStorage. */
function changeInOtherTab(key, value) {
  if (value === null) localStorage.clear();
  else localStorage.setItem(key, value);
  window.dispatchEvent(new window.StorageEvent('storage', { key, newValue: value }));
}

beforeEach(() => changeInOtherTab(null, null));

test('progress made in another tab is shown and not overwritten', () => {
  const [first, second, third] = boxes();
  first.click();
  assert.deepEqual(saved(), [first.value]);

  changeInOtherTab(STORAGE_KEY, JSON.stringify([first.value, second.value]));
  assert.equal(second.checked, true);
  assert.match(document.querySelector('#overall-count').textContent, /^2 of /);

  third.click();
  assert.deepEqual(saved().sort(), [first.value, second.value, third.value].sort());
});

test('other keys and broken data from another tab are harmless', () => {
  const [first] = boxes();
  first.click();
  changeInOtherTab('web-dev-roadmap-pk:theme', 'dark');
  assert.equal(first.checked, true);
  changeInOtherTab(STORAGE_KEY, '{broken');
  assert.equal(first.checked, false);
});

test('with "Hide completed" on, focus moves on from an item that disappears', () => {
  const hide = document.querySelector('#hide-done');
  const [first, second] = boxes();
  first.focus();
  first.click();
  assert.equal(document.activeElement, first, 'nothing is hidden yet, so the focus stays');

  hide.click();
  second.focus();
  second.click();
  assert.equal(document.activeElement, boxes()[2]);

  // Finishing a stage hides its button too: go to the first item of the next stage.
  const [stageOne, stageTwo] = document.querySelectorAll('.stage');
  stageOne.querySelector('.stage-toggle').focus();
  stageOne.querySelector('.stage-toggle').click();
  assert.equal(document.activeElement, stageTwo.querySelector('input[data-item]'));

  // Last open item: nothing follows, so go back; with everything done, use the switch.
  const last = boxes().at(-1);
  last.focus();
  last.click();
  assert.equal(document.activeElement, boxes().at(-2));
  for (const button of document.querySelectorAll('.stage-toggle')) {
    if (button.closest('.stage').dataset.complete === 'false') button.click();
  }
  assert.equal(document.activeElement, hide);
  hide.click();
});

test('with "Hide completed" on, a link to a finished stage still shows it', () => {
  const style = document.createElement('style');
  style.textContent = read('css/styles.css');
  document.head.append(style);
  const hide = document.querySelector('#hide-done');
  const section = document.querySelector('.stage');
  const display = () => window.getComputedStyle(section).display;

  section.querySelector('.stage-toggle').click();
  hide.click();
  assert.equal(display(), 'none');
  document.querySelector(`#stage-nav a[href="#${section.id}"]`).click();
  assert.notEqual(display(), 'none');

  // Finishing it again hides it as before.
  section.querySelector('input[data-item]').click();
  section.querySelector('input[data-item]').click();
  assert.equal(display(), 'none');

  hide.click();
  style.remove();
});
