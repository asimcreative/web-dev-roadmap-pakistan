import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY,
  exportProgress,
  importProgress,
  itemIds,
  loadProgress,
  nextUp,
  prune,
  saveProgress,
  setDone,
  setStageDone,
  stageItemIds,
  stats,
} from '../js/progress.js';

const roadmap = {
  stages: [
    {
      id: 'basics',
      topics: [{ id: 'basics/git' }, { id: 'basics/http' }],
      projects: [{ id: 'basics/profile-page' }],
    },
    {
      id: 'js',
      topics: [{ id: 'js/dom' }],
      projects: [{ id: 'js/todo' }, { id: 'js/quiz' }],
    },
  ],
};

/** Minimal in-memory Storage. */
function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    data,
  };
}

test('collects item ids per stage and for the whole roadmap', () => {
  assert.deepEqual(stageItemIds(roadmap.stages[0]), ['basics/git', 'basics/http', 'basics/profile-page']);
  assert.equal(itemIds(roadmap).length, 6);
});

test('setDone and setStageDone return new sets', () => {
  const empty = new Set();
  const one = setDone(empty, 'js/dom', true);
  assert.equal(empty.size, 0);
  assert.ok(one.has('js/dom'));
  assert.equal(setDone(one, 'js/dom', false).size, 0);
  const stage = setStageDone(one, roadmap.stages[1], true);
  assert.deepEqual([...stage].sort(), ['js/dom', 'js/quiz', 'js/todo']);
  assert.equal(setStageDone(stage, roadmap.stages[1], false).size, 0);
});

test('stats count overall and per-stage progress', () => {
  const done = new Set(['basics/git', 'basics/http', 'basics/profile-page', 'js/dom']);
  const result = stats(roadmap, done);
  assert.equal(result.done, 4);
  assert.equal(result.total, 6);
  assert.equal(result.percent, 67);
  assert.deepEqual(result.stages.basics, { done: 3, total: 3, percent: 100, complete: true });
  assert.equal(result.stages.js.percent, 33);
  assert.equal(result.stages.js.complete, false);
});

test('stats handle an empty roadmap', () => {
  assert.deepEqual(stats({ stages: [] }, new Set()), { done: 0, total: 0, percent: 0, stages: {} });
});

test('nextUp walks topics before projects, stage by stage', () => {
  assert.equal(nextUp(roadmap, new Set()).item.id, 'basics/git');
  assert.equal(nextUp(roadmap, new Set(['basics/git', 'basics/http'])).kind, 'project');
  const almost = new Set(itemIds(roadmap).filter((id) => id !== 'js/quiz'));
  assert.equal(nextUp(roadmap, almost).item.id, 'js/quiz');
  assert.equal(nextUp(roadmap, new Set(itemIds(roadmap))), null);
});

test('saves and loads progress through storage', () => {
  const storage = memoryStorage();
  assert.equal(saveProgress(storage, new Set(['js/dom', 'basics/git'])), true);
  assert.equal(storage.getItem(STORAGE_KEY), '["basics/git","js/dom"]');
  assert.deepEqual([...loadProgress(storage, roadmap)].sort(), ['basics/git', 'js/dom']);
});

test('loading ignores broken data and unknown ids', () => {
  assert.equal(loadProgress(memoryStorage({ [STORAGE_KEY]: '{not json' })).size, 0);
  assert.equal(loadProgress(memoryStorage({ [STORAGE_KEY]: '{"a":1}' })).size, 0);
  assert.equal(loadProgress(null).size, 0);
  const storage = memoryStorage({ [STORAGE_KEY]: JSON.stringify(['js/dom', 'old/removed', 42]) });
  assert.deepEqual([...loadProgress(storage, roadmap)], ['js/dom']);
});

test('saving reports failure when storage throws', () => {
  const broken = { setItem() { throw new Error('QuotaExceededError'); } };
  assert.equal(saveProgress(broken, new Set(['x'])), false);
});

test('prune drops ids that are not in the roadmap', () => {
  assert.deepEqual([...prune(new Set(['js/dom', 'nope']), roadmap)], ['js/dom']);
});

test('export and import round-trip', () => {
  const text = exportProgress(new Set(['js/todo', 'basics/git']), '2026-12-16T00:00:00.000Z');
  const parsed = JSON.parse(text);
  assert.equal(parsed.version, 1);
  assert.equal(parsed.savedAt, '2026-12-16T00:00:00.000Z');
  assert.deepEqual(parsed.done, ['basics/git', 'js/todo']);
  assert.deepEqual([...importProgress(text, roadmap)].sort(), ['basics/git', 'js/todo']);
});

test('import accepts a plain array and rejects bad files', () => {
  assert.deepEqual([...importProgress('["js/dom","unknown"]', roadmap)], ['js/dom']);
  assert.throws(() => importProgress('nope', roadmap), /not valid JSON/);
  assert.throws(() => importProgress('{"done": "js/dom"}', roadmap), /list of completed items/);
  assert.throws(() => importProgress('[1, 2]', roadmap), /list of completed items/);
});

test('import refuses a file whose items are all unknown instead of wiping progress', () => {
  assert.throws(() => importProgress('["other/a","other/b"]', roadmap), /None of the items/);
  assert.throws(() => importProgress('{"done": ["laravel/eloquent"]}', roadmap), /None of the items/);
  assert.equal(importProgress('{"done": []}', roadmap).size, 0);
  assert.deepEqual([...importProgress('["other/a"]')], ['other/a']);
});
