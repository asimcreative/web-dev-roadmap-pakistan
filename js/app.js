// Renders the roadmap as an interactive checklist. Progress is kept in
// localStorage through the pure helpers in progress.js.

import { STORAGE_KEY, exportProgress, importProgress, loadProgress, nextUp, saveProgress, setDone, setStageDone, stats } from './progress.js';

const THEME_KEY = 'web-dev-roadmap-pk:theme';
const HIDE_KEY = 'web-dev-roadmap-pk:hide-done';
const TYPE_LABELS = { course: 'Course', docs: 'Docs', guide: 'Guide', book: 'Book', practice: 'Practice', video: 'Video', tool: 'Tool' };

const $ = (selector, root = document) => root.querySelector(selector);
const storage = (() => {
  try {
    const probe = '__roadmap_probe__';
    localStorage.setItem(probe, probe);
    localStorage.removeItem(probe);
    return localStorage;
  } catch {
    return null;
  }
})();

const state = { roadmap: null, done: new Set() };

function setStatus(message) {
  $('#status').textContent = message;
}

/* Theme */

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('#theme-toggle').setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}

function initTheme() {
  applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
  $('#theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* private mode: the theme still changes for this visit */
    }
  });
}

/* Rendering */

function checkItem(item, detail) {
  const li = document.createElement('li');
  li.dataset.id = item.id;
  const label = document.createElement('label');
  label.className = 'check';
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.value = item.id;
  input.dataset.item = item.id;
  const text = document.createElement('span');
  const title = document.createElement('span');
  title.className = 'check-title';
  title.textContent = item.title;
  const small = document.createElement('span');
  small.className = 'check-detail';
  small.textContent = detail;
  text.append(title, small);
  label.append(input, text);
  li.append(label);
  return li;
}

function resourceItem(resource) {
  const li = document.createElement('li');
  const link = document.createElement('a');
  link.href = resource.url;
  link.textContent = resource.title;
  link.rel = 'noopener';
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = TYPE_LABELS[resource.type] ?? resource.type;
  li.append(link, badge);
  if (resource.note) {
    const note = document.createElement('span');
    note.className = 'resource-note';
    note.textContent = resource.note;
    li.append(note);
  }
  return li;
}

function renderStages(roadmap) {
  const container = $('#stages');
  const template = $('#stage-template');
  const nav = $('#stage-nav');
  nav.replaceChildren();

  roadmap.stages.forEach((stage, index) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.id = stage.id;
    node.dataset.stage = stage.id;
    node.setAttribute('aria-labelledby', `${stage.id}-title`);
    $('.stage-number', node).textContent = `Stage ${index + 1}`;
    const title = $('.stage-title', node);
    title.id = `${stage.id}-title`;
    title.textContent = stage.title;
    $('.stage-weeks', node).textContent = stage.weeks === 'ongoing' ? 'Ongoing' : `${stage.weeks} weeks`;
    $('.stage-summary', node).textContent = stage.summary;
    $('.milestone-text', node).textContent = stage.milestone;
    $('.tip', node).textContent = stage.tip;
    $('.topics', node).append(...stage.topics.map((topic) => checkItem(topic, topic.detail)));
    $('.projects', node).append(...stage.projects.map((project) => checkItem(project, project.description)));
    $('.resources', node).append(...stage.resources.map(resourceItem));
    $('.stage-toggle', node).dataset.stage = stage.id;
    container.append(node);

    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${stage.id}`;
    link.dataset.stage = stage.id;
    link.textContent = `${index + 1}. ${stage.title}`;
    const percent = document.createElement('span');
    percent.className = 'chip-percent';
    link.append(percent);
    li.append(link);
    nav.append(li);
  });

  const done = document.createElement('p');
  done.className = 'all-done';
  done.id = 'all-done';
  done.hidden = true;
  done.textContent = 'Mubarak ho! You have completed every stage. Keep building, keep sharing, and help the next learner.';
  container.append(done);
}

/** Updates checkboxes, bars, counters and the next-up hint from state.done. */
function refresh() {
  const { roadmap, done } = state;
  const result = stats(roadmap, done);

  for (const input of document.querySelectorAll('input[data-item]')) {
    input.checked = done.has(input.dataset.item);
    input.closest('li').dataset.done = String(input.checked);
  }

  for (const stage of roadmap.stages) {
    const info = result.stages[stage.id];
    const section = document.getElementById(stage.id);
    section.dataset.complete = String(info.complete);
    $('.bar-value', section).style.width = `${info.percent}%`;
    $('.stage-progress-text', section).textContent = `· ${info.done} of ${info.total} done (${info.percent}%)`;
    $('.stage-toggle', section).textContent = info.complete ? 'Mark stage as not done' : 'Mark whole stage as done';
    const chip = document.querySelector(`#stage-nav a[data-stage="${stage.id}"]`);
    chip.dataset.complete = String(info.complete);
    $('.chip-percent', chip).textContent = `${info.percent}%`;
  }

  $('#overall-percent').textContent = `${result.percent}%`;
  $('#overall-count').textContent = `${result.done} of ${result.total}`;
  $('#overall-ring').setAttribute('aria-label', `${result.percent} percent complete`);
  $('#ring-value').style.strokeDasharray = `${result.percent} 100`;

  const next = nextUp(roadmap, done);
  const hint = $('#next-up');
  hint.replaceChildren();
  if (next) {
    hint.append('Next up: ');
    const link = document.createElement('a');
    link.href = `#${next.stage.id}`;
    link.textContent = next.item.title;
    hint.append(link, ` (${next.stage.title})`);
  } else {
    hint.textContent = 'Every item is done. Excellent work!';
  }
  $('#all-done').hidden = next !== null;
}

function persist() {
  if (!saveProgress(storage, state.done)) {
    setStatus('Progress could not be saved in this browser (private mode or storage is full). Use Export to keep a copy.');
  }
}

/**
 * "Hide completed" removes an item, or a whole finished stage, as soon as it is
 * done. Without this the keyboard focus goes with it and Tab starts again at
 * the top of the page. CSS does the hiding, see .hide-done in styles.css.
 */
function keepFocus(control) {
  if (!document.body.classList.contains('hide-done')) return;
  if (!control.closest('li[data-done="true"], .stage[data-complete="true"]')) return;
  const open = [...document.querySelectorAll('input[data-item]:not(:checked)')];
  const next = open.find((input) => control.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING);
  (next ?? open.at(-1) ?? $('#hide-done')).focus();
}

/** A followed link shows its stage even when "Hide completed" would hide it. */
function showLinked(hash) {
  for (const section of document.querySelectorAll('.stage')) {
    section.toggleAttribute('data-linked', `#${section.id}` === hash);
  }
}

function bindLinks() {
  // On click, before the browser scrolls: a hidden section cannot be scrolled to.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) showLinked(link.getAttribute('href'));
  });
  window.addEventListener('hashchange', () => {
    showLinked(location.hash);
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
}

function bindChecklist() {
  $('#stages').addEventListener('change', (event) => {
    const input = event.target.closest('input[data-item]');
    if (!input) return;
    state.done = setDone(state.done, input.dataset.item, input.checked);
    input.closest('.stage').removeAttribute('data-linked');
    persist();
    refresh();
    keepFocus(input);
  });

  $('#stages').addEventListener('click', (event) => {
    const button = event.target.closest('.stage-toggle');
    if (!button) return;
    const stage = state.roadmap.stages.find((item) => item.id === button.dataset.stage);
    const complete = stats(state.roadmap, state.done).stages[stage.id].complete;
    state.done = setStageDone(state.done, stage, !complete);
    button.closest('.stage').removeAttribute('data-linked');
    persist();
    refresh();
    keepFocus(button);
    setStatus(complete ? `${stage.title} marked as not done.` : `${stage.title} marked as done.`);
  });
}

/**
 * Follows changes made in another tab. Every save writes the whole list, so a
 * tab with an old copy would otherwise undo what was ticked in the other one.
 */
function bindOtherTabs() {
  window.addEventListener('storage', (event) => {
    if (event.key !== null && event.key !== STORAGE_KEY) return; // null: storage was cleared
    state.done = loadProgress(storage, state.roadmap);
    refresh();
  });
}

/* Export, import, reset and hide completed */

function bindTools() {
  const hide = $('#hide-done');
  hide.checked = storage?.getItem(HIDE_KEY) === '1';
  document.body.classList.toggle('hide-done', hide.checked);
  hide.addEventListener('change', () => {
    document.body.classList.toggle('hide-done', hide.checked);
    storage?.setItem(HIDE_KEY, hide.checked ? '1' : '0');
    setStatus(hide.checked ? 'Completed items are hidden.' : 'Showing all items.');
  });

  $('#export-progress').addEventListener('click', () => {
    const blob = new Blob([exportProgress(state.done)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'web-dev-roadmap-progress.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    setStatus(`Exported ${state.done.size} completed item(s).`);
  });

  $('#import-file').addEventListener('change', async (event) => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;
    try {
      state.done = importProgress(await file.text(), state.roadmap);
      persist();
      refresh();
      setStatus(`Imported ${state.done.size} completed item(s).`);
    } catch (error) {
      setStatus(`Import failed: ${error.message}`);
    }
  });

  $('#reset-progress').addEventListener('click', () => {
    if (state.done.size === 0) {
      setStatus('There is no progress to reset.');
      return;
    }
    if (!window.confirm('Reset all progress? Export first if you want a backup.')) return;
    state.done = new Set();
    persist();
    refresh();
    setStatus('Progress reset. Good luck with your fresh start!');
  });
}

async function main() {
  initTheme();
  try {
    const response = await fetch('data/roadmap.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    state.roadmap = await response.json();
  } catch {
    $('#next-up').textContent = 'The roadmap could not be loaded. Please refresh the page.';
    return;
  }
  state.done = loadProgress(storage, state.roadmap);
  renderStages(state.roadmap);
  bindChecklist();
  bindTools();
  bindOtherTabs();
  bindLinks();
  refresh();
  showLinked(location.hash);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  if (!storage) setStatus('This browser blocks storage, so progress will not be remembered. Use Export to keep a copy.');
}

main();
