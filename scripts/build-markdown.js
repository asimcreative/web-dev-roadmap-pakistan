// Builds ROADMAP.md from data/roadmap.json so the roadmap can be read on
// GitHub without JavaScript. Run `npm run build` after editing the JSON;
// the tests fail if ROADMAP.md is out of date.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const TYPE_LABELS = { course: 'Course', docs: 'Docs', guide: 'Guide', book: 'Book', practice: 'Practice', video: 'Video', tool: 'Tool' };

/** GitHub-style heading slug. */
export function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-');
}

const stageHeading = (stage, index) => `Stage ${index + 1}: ${stage.title}`;

export function renderMarkdown(roadmap) {
  const lines = [];
  const push = (...items) => lines.push(...items);
  const total = roadmap.stages.reduce((sum, stage) => sum + stage.topics.length + stage.projects.length, 0);

  push(
    `# ${roadmap.title}`,
    '',
    roadmap.intro,
    '',
    `> Interactive version with a progress checklist: https://asimcreative.github.io/web-dev-roadmap-pakistan/`,
    '>',
    '> This file is built from `data/roadmap.json` by `npm run build`. Edit the JSON, not this file.',
    '',
    `**${roadmap.stages.length} stages, ${total} checklist items.** Time estimates assume about two hours of focused study a day.`,
    '',
    '## Stages',
    '',
    '| # | Stage | Time | Milestone |',
    '| --- | --- | --- | --- |',
  );
  roadmap.stages.forEach((stage, index) => {
    const time = stage.weeks === 'ongoing' ? 'Ongoing' : `${stage.weeks} weeks`;
    push(`| ${index + 1} | [${stage.title}](#${slugify(stageHeading(stage, index))}) | ${time} | ${stage.milestone} |`);
  });

  roadmap.stages.forEach((stage, index) => {
    const time = stage.weeks === 'ongoing' ? 'Ongoing' : `${stage.weeks} weeks`;
    push('', `## ${stageHeading(stage, index)}`, '', `**Time:** ${time}`, '', stage.summary, '', `> **Tip:** ${stage.tip}`, '', '### Learn', '');
    for (const topic of stage.topics) push(`- [ ] **${topic.title}**: ${topic.detail}`);
    push('', '### Free resources', '');
    for (const resource of stage.resources) {
      const note = resource.note ? ` ${resource.note}` : '';
      push(`- [${resource.title}](${resource.url}) (${TYPE_LABELS[resource.type]})${note}`);
    }
    push('', '### Build', '');
    for (const project of stage.projects) push(`- [ ] **${project.title}**: ${project.description}`);
    push('', '### Milestone', '', stage.milestone, '', '[Back to stages](#stages)');
  });

  push('', '---', '', 'Built by [Asim Saleem](https://www.asimsaleem.dev). Resources belong to their authors.', '');
  return lines.join('\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = new URL('..', import.meta.url);
  const roadmap = JSON.parse(readFileSync(new URL('data/roadmap.json', root), 'utf8'));
  writeFileSync(new URL('ROADMAP.md', root), renderMarkdown(roadmap));
  console.log('ROADMAP.md updated.');
}
