#!/usr/bin/env node
// Checks that every resource link in data/roadmap.json still responds. Needs internet access,
// so it is not part of `npm test`. Run it with `npm run links`.
//
// - 2xx and 3xx (after redirects) pass.
// - 401, 403 and 429 are reported as warnings: many big sites block scripts.
// - Incomplete TLS certificate chains are warnings too: browsers repair them,
//   Node does not.
// - Network errors are retried once, then anything else (404, 410, 5xx, DNS
//   errors, timeouts) fails.

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';


const root = fileURLToPath(new URL('..', import.meta.url));
const target = process.argv[2] ?? join(root, 'data', 'roadmap.json');
const CONCURRENCY = 6;
const RETRY_DELAY_MS = 1500;
const BLOCKED = [401, 403, 429];
const TLS_CHAIN = new Set(['UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'UNABLE_TO_GET_ISSUER_CERT_LOCALLY', 'CERT_UNTRUSTED']);
const TIMEOUT_MS = 20000;
const HEADERS = {
  'user-agent': 'Mozilla/5.0 (compatible; roadmap-link-checker/1.0)',
  accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
};

const roadmap = JSON.parse(await readFile(target, 'utf8'));
const entries = roadmap.stages.flatMap((stage) => stage.resources.map((resource) => ({ name: resource.title, url: resource.url, line: stage.id })));

async function probeOnce(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const response = await fetch(url, { method, redirect: 'follow', headers: HEADERS, signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (method === 'GET') await response.body?.cancel();
      // Some servers reject HEAD; retry those with GET.
      if (method === 'HEAD' && (response.status === 405 || response.status === 404 || response.status >= 500)) continue;
      return { status: response.status };
    } catch (error) {
      if (method === 'GET') return { status: 0, error: error.name === 'TimeoutError' ? 'timeout' : error.cause?.code ?? error.message };
    }
  }
  return { status: 0, error: 'no response' };
}

async function probe(url) {
  const first = await probeOnce(url);
  if (first.status !== 0 || TLS_CHAIN.has(first.error)) return first;
  await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
  return probeOnce(url);
}

const results = [];
let next = 0;
async function worker() {
  while (next < entries.length) {
    const entry = entries[next];
    next += 1;
    results.push({ entry, ...(await probe(entry.url)) });
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const isWarning = ({ status, error }) => BLOCKED.includes(status) || TLS_CHAIN.has(error);
const warnings = results.filter(isWarning);
const failures = results.filter((result) => !isWarning(result) && (result.status === 0 || result.status >= 400));

for (const { entry, status, error } of warnings) console.warn(`warn  ${status || error} ${entry.line}: ${entry.name}: ${entry.url}`);
for (const { entry, status, error } of failures) console.error(`FAIL  ${status || error} ${entry.line}: ${entry.name}: ${entry.url}`);

console.log(`${results.length} links checked: ${results.length - warnings.length - failures.length} ok, ${warnings.length} warnings, ${failures.length} failed.`);
if (failures.length > 0) process.exit(1);
