import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderMarkdown, slugify } from '../scripts/build-markdown.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const roadmap = JSON.parse(read('data/roadmap.json'));

test('ROADMAP.md is up to date with data/roadmap.json (run npm run build)', () => {
  assert.equal(read('ROADMAP.md'), renderMarkdown(roadmap));
});

test('every in-page link in ROADMAP.md points to a heading', () => {
  const markdown = read('ROADMAP.md');
  const slugs = new Set(
    markdown
      .split('\n')
      .filter((line) => /^#{1,6} /.test(line))
      .map((line) => slugify(line.replace(/^#+ /, ''))),
  );
  const anchors = [...markdown.matchAll(/\]\(#([^)]+)\)/g)].map((match) => match[1]);
  assert.ok(anchors.length >= roadmap.stages.length);
  for (const anchor of anchors) assert.ok(slugs.has(anchor), `#${anchor} has no heading`);
});

test('markdown lists every topic, project and resource', () => {
  const markdown = renderMarkdown(roadmap);
  for (const stage of roadmap.stages) {
    for (const topic of stage.topics) assert.ok(markdown.includes(`**${topic.title}**: ${topic.detail}`), topic.id);
    for (const project of stage.projects) assert.ok(markdown.includes(`**${project.title}**`), project.id);
    for (const resource of stage.resources) assert.ok(markdown.includes(`](${resource.url})`), resource.url);
  }
});

test('slugify matches GitHub heading anchors', () => {
  assert.equal(slugify('Stage 2: HTML and CSS'), 'stage-2-html-and-css');
  assert.equal(slugify('Stage 9: Freelancing and Career'), 'stage-9-freelancing-and-career');
});

test('README badges and stage table match the data', () => {
  const readme = read('README.md');
  const items = roadmap.stages.reduce((sum, stage) => sum + stage.topics.length + stage.projects.length, 0);
  assert.ok(readme.includes(`badge/stages-${roadmap.stages.length}-`), 'stages badge');
  assert.ok(readme.includes(`badge/checklist-${items}%20items-`), 'checklist badge');
  roadmap.stages.forEach((stage, index) => {
    assert.ok(readme.includes(`(ROADMAP.md#${slugify(`Stage ${index + 1}: ${stage.title}`)})`), `README links stage ${stage.id}`);
  });
});
