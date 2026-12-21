import { after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { STORAGE_KEY } from '../js/progress.js';

// Runs the real page script against index.html in jsdom.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const { window } = new JSDOM(read('index.html'), { url: 'https://example.com/' });
const { document, localStorage } = window;
const globals = { window, document, localStorage, location: window.location };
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
