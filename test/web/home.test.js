import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../../web/index.html', import.meta.url), 'utf8');

test('home loads data by script, never fetch or modules', () => {
  assert.match(html, /<script src="\.\/lessons\.js"><\/script>\s*<script src="\.\/lesson-model\.js"><\/script>/);
  assert.doesNotMatch(html, /fetch\(|type="module"/);
});

test('home renders results through homeModel and links the ledger', () => {
  assert.match(html, /homeModel\(globalThis\.LESSONS\)/);
  assert.match(html, /id="results"/);
  assert.match(html, /id="start-here"/);
  assert.match(html, /href="checks\.html"/);
  assert.match(html, /id="news"/);
});

// The null-href → not-a-link rule itself is pinned on pathModel in
// lessons.test.js; this checks the page says so to the reader.
test('unavailable steps say so', () => {
  assert.match(html, /lesson coming soon/);
  assert.match(html, /unavailable/);
});

test('home loads news by script and renders through newsModel', () => {
  assert.match(html, /<script src="\.\/news\.js"><\/script>/);
  assert.match(html, /<script src="\.\/news-model\.js"><\/script>/);
  assert.match(html, /newsModel\(globalThis\.NEWS/);
  assert.match(html, /News didn.t load/);
  assert.match(html, /No news yet\./);
  assert.doesNotMatch(html, /innerHTML/);
  assert.doesNotMatch(html, /News watch arrives in a later update/);
});

// Card text comes from the open web via the routine, and private browsing can
// make localStorage throw. Either must leave the page working.
test('every localStorage access is inside a try block', () => {
  const uses = [...html.matchAll(/localStorage/g)];
  assert.ok(uses.length >= 2, 'expected a read and a write');
  for (const m of uses) {
    const before = html.slice(0, m.index);
    assert.ok(before.lastIndexOf('try {') > before.lastIndexOf('}'), `localStorage outside try at ${m.index}`);
  }
});

// A stalled watch must be visible on the page, not only in a cloud run log.
test('home shows how far the watch has checked', () => {
  assert.match(html, /globalThis\.NEWS\.checkedThrough/);
  assert.match(html, /Weekly news watch: last checked through/);
});

test('news cards show the unconfirmed marker', () => {
  assert.match(html, /not yet confirmed against primary sources/);
});

test('the ledger moved intact', async () => {
  const ledger = await readFile(new URL('../../web/checks.html', import.meta.url), 'utf8');
  assert.match(ledger, /<title>Check ledger<\/title>/);
  assert.match(ledger, /href="index\.html"/);
});

test('each result shows its fact line and links its label to its meaning', () => {
  assert.match(html, /p\.kindText/);
  assert.match(html, /p\.announced/);
  assert.match(html, /p\.claimants/);
  assert.match(html, /labels\.html#\$\{p\.labelId\}/);
});

test('the labels page explains every label, with an anchor per label id', async () => {
  const labels = await readFile(new URL('../../web/labels.html', import.meta.url), 'utf8');
  await import('../../web/lessons.js');
  for (const [id, name] of Object.entries(globalThis.TRUST_LABELS)) {
    assert.match(labels, new RegExp(`<dt id="${id}"><span class="label-chip[^"]*">${name}</span></dt>`));
  }
});

// Every page carries the same menu, so nothing is reachable only from a footer
// and the old calculator is no longer a dead end.
const PAGES = ['index.html', 'labels.html', 'checks.html', 'calculator.html',
  'lessons/euler.html', 'lessons/jacobian.html', 'lessons/sendov.html', 'lessons/navier-stokes.html'];
for (const page of PAGES) {
  test(`${page} carries the site menu`, async () => {
    const src = await readFile(new URL(`../../web/${page}`, import.meta.url), 'utf8');
    const p = page.startsWith('lessons/') ? '\\.\\./' : '';
    const nav = src.match(/<nav class="site-nav" aria-label="Site">([\s\S]*?)<\/nav>/);
    assert.ok(nav, 'no site menu');
    for (const href of ['index\\.html', 'index\\.html#results', 'labels\\.html', 'checks\\.html']) {
      assert.match(nav[1], new RegExp(`href="${p}${href}"`));
    }
    assert.match(src, /site\.css/);
  });
}

test('home carries the workspace name', () => {
  assert.match(html, /<h1>Calculator Workspace<\/h1>/);
});
