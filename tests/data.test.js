import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const roadmap = JSON.parse(readFileSync(new URL('../data/roadmap.json', import.meta.url), 'utf8'));
const RESOURCE_TYPES = new Set(['course', 'docs', 'guide', 'book', 'practice', 'video', 'tool']);
const EXPECTED_STAGES = [
  'foundations',
  'html-css',
  'javascript',
  'frontend-framework',
  'php',
  'databases',
  'laravel',
  'devops',
  'freelancing-career',
];

const text = (value) => typeof value === 'string' && value.trim().length > 0 && value === value.trim();

test('roadmap has a title, intro and the expected stages in order', () => {
  assert.ok(text(roadmap.title));
  assert.ok(text(roadmap.intro));
  assert.match(roadmap.updated, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(roadmap.stages.map((stage) => stage.id), EXPECTED_STAGES);
});

test('every stage has a summary, duration, tip, milestone, topics, resources and projects', () => {
  for (const stage of roadmap.stages) {
    for (const key of ['title', 'summary', 'tip', 'milestone', 'weeks']) assert.ok(text(stage[key]), `${stage.id}.${key}`);
    assert.match(stage.weeks, /^(\d+-\d+|ongoing)$/, `${stage.id}.weeks`);
    assert.ok(stage.topics.length >= 5, `${stage.id} needs at least 5 topics`);
    assert.ok(stage.resources.length >= 4, `${stage.id} needs at least 4 resources`);
    assert.ok(stage.projects.length >= 2, `${stage.id} needs at least 2 projects`);
  }
});

test('topic and project ids are unique, prefixed with the stage id and slug-shaped', () => {
  const seen = new Set();
  for (const stage of roadmap.stages) {
    for (const item of [...stage.topics, ...stage.projects]) {
      assert.match(item.id, new RegExp(`^${stage.id}/[a-z0-9]+(-[a-z0-9]+)*$`), item.id);
      assert.ok(!seen.has(item.id), `duplicate id ${item.id}`);
      seen.add(item.id);
      assert.ok(text(item.title), `${item.id}.title`);
    }
    for (const topic of stage.topics) assert.ok(text(topic.detail), `${topic.id}.detail`);
    for (const project of stage.projects) assert.ok(text(project.description), `${project.id}.description`);
  }
});

test('resources are free-text titles with https links, a known type and no duplicates per stage', () => {
  for (const stage of roadmap.stages) {
    const urls = new Set();
    for (const resource of stage.resources) {
      assert.ok(text(resource.title), `${stage.id} resource title`);
      assert.ok(RESOURCE_TYPES.has(resource.type), `${resource.title}: unknown type ${resource.type}`);
      const url = new URL(resource.url);
      assert.equal(url.protocol, 'https:', `${resource.title} must use https`);
      assert.ok(!url.search.includes('utm_'), `${resource.title} has tracking parameters`);
      assert.ok(!urls.has(resource.url), `${stage.id}: duplicate resource ${resource.url}`);
      urls.add(resource.url);
      if ('note' in resource) assert.ok(text(resource.note), `${resource.title}.note`);
    }
  }
});

test('sentences end with punctuation', () => {
  for (const stage of roadmap.stages) {
    for (const value of [stage.summary, stage.tip, stage.milestone]) assert.match(value, /[.!?]$/, value);
    for (const topic of stage.topics) assert.match(topic.detail, /[.!?]$/, topic.id);
    for (const project of stage.projects) assert.match(project.description, /[.!?]$/, project.id);
  }
});

test('the roadmap keeps its Pakistan focus', () => {
  const all = JSON.stringify(roadmap);
  for (const word of ['PKR', 'Urdu', 'cash on delivery', 'cPanel', 'CNIC']) {
    assert.ok(all.includes(word), `expected the roadmap to mention ${word}`);
  }
});
