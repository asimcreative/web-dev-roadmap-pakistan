// Progress logic for the roadmap checklist. Pure functions with no DOM access,
// so the same code runs in the browser and in node:test.
//
// Progress is a Set of completed item ids. Items are the topics and projects
// of every stage; their ids look like "html-css/flexbox-grid".

export const STORAGE_KEY = 'web-dev-roadmap-pk:progress:v1';
export const EXPORT_VERSION = 1;

/** Ids of every checkable item in one stage (topics first, then projects). */
export function stageItemIds(stage) {
  return [...stage.topics.map((topic) => topic.id), ...stage.projects.map((project) => project.id)];
}

/** Ids of every checkable item in the roadmap. */
export function itemIds(roadmap) {
  return roadmap.stages.flatMap(stageItemIds);
}

/** Removes ids that no longer exist in the roadmap (for example after an item was renamed). */
export function prune(done, roadmap) {
  const known = new Set(itemIds(roadmap));
  return new Set([...done].filter((id) => known.has(id)));
}

/** Reads progress from a Storage-like object. Broken or missing data means no progress. */
export function loadProgress(storage, roadmap) {
  let ids = [];
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) ids = parsed.filter((id) => typeof id === 'string');
  } catch {
    ids = [];
  }
  const done = new Set(ids);
  return roadmap ? prune(done, roadmap) : done;
}

/** Writes progress to a Storage-like object. Returns false if storage is unavailable or full. */
export function saveProgress(storage, done) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify([...done].sort()));
    return true;
  } catch {
    return false;
  }
}

/** Returns a new Set with the item marked done or not done. */
export function setDone(done, id, checked) {
  const next = new Set(done);
  if (checked) next.add(id);
  else next.delete(id);
  return next;
}

/** Marks every item of a stage as done or not done. */
export function setStageDone(done, stage, checked) {
  let next = new Set(done);
  for (const id of stageItemIds(stage)) next = setDone(next, id, checked);
  return next;
}

const percent = (part, whole) => (whole === 0 ? 0 : Math.round((part / whole) * 100));

/** Overall and per-stage counts. */
export function stats(roadmap, done) {
  const stages = {};
  let total = 0;
  let completed = 0;
  for (const stage of roadmap.stages) {
    const ids = stageItemIds(stage);
    const finished = ids.filter((id) => done.has(id)).length;
    stages[stage.id] = { done: finished, total: ids.length, percent: percent(finished, ids.length), complete: finished === ids.length };
    total += ids.length;
    completed += finished;
  }
  return { done: completed, total, percent: percent(completed, total), stages };
}

/** The first unfinished item in roadmap order, or null when everything is done. */
export function nextUp(roadmap, done) {
  for (const stage of roadmap.stages) {
    const topic = stage.topics.find((item) => !done.has(item.id));
    if (topic) return { stage, item: topic, kind: 'topic' };
    const project = stage.projects.find((item) => !done.has(item.id));
    if (project) return { stage, item: project, kind: 'project' };
  }
  return null;
}

/** Serialises progress for a backup file. */
export function exportProgress(done, savedAt = new Date().toISOString()) {
  return JSON.stringify({ app: 'web-dev-roadmap-pakistan', version: EXPORT_VERSION, savedAt, done: [...done].sort() }, null, 2);
}

/**
 * Parses a backup file. Accepts the export format or a plain array of ids.
 * Unknown ids are dropped when a roadmap is given. Throws on invalid input,
 * and when the file lists items but none of them are in the roadmap (a
 * different file was picked), so existing progress is not wiped by mistake.
 */
export function importProgress(text, roadmap) {
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('The file is not valid JSON.');
  }
  const ids = Array.isArray(parsed) ? parsed : parsed?.done;
  if (!Array.isArray(ids) || !ids.every((id) => typeof id === 'string')) {
    throw new Error('The file does not contain a list of completed items.');
  }
  const done = new Set(ids);
  if (!roadmap) return done;
  const known = prune(done, roadmap);
  if (done.size > 0 && known.size === 0) {
    throw new Error('None of the items in the file are part of this roadmap. Your progress was not changed.');
  }
  return known;
}
