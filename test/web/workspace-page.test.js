import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const read = (p) => readFile(new URL(`../../web/${p}`, import.meta.url), 'utf8');
const html = await read('index.html');
const script = html.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/)[1];

test('loads data by classic scripts in order, never fetch or modules', () => {
  const order = ['results.js', 'workspace-data.js', 'workspace-model.js', 'news.js', 'news-model.js',
    'lessons/euler-check.js', 'lessons/jacobian-check.js', 'lessons/sendov-picture.js', 'visuals.js'];
  let at = -1;
  for (const f of order) {
    const i = html.indexOf(`<script src="./${f}"></script>`);
    assert.ok(i > at, `${f} is loaded, after the one before it`);
    at = i;
  }
  assert.doesNotMatch(html, /fetch\(|type="module"/);
});

test('the only outside scripts are pinned versions from cdnjs', () => {
  const ext = [...html.matchAll(/<script src="(https?:[^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ext, [
    'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/d3/7.8.5/d3.min.js',
  ]);
  // KaTeX draws MathML, so the page needs no KaTeX stylesheet.
  assert.match(script, /output: 'mathml'/);
  assert.doesNotMatch(html, /katex\.min\.css/);
});

// Private browsing can make localStorage throw; the page must keep working.
test('every localStorage access is inside a try block', () => {
  const uses = [...script.matchAll(/localStorage/g)];
  assert.ok(uses.length >= 4);
  for (const m of uses) {
    const before = script.slice(0, m.index);
    assert.ok(before.lastIndexOf('try {') > before.lastIndexOf('}'), `localStorage outside try at ${m.index}`);
  }
});

test('the shell matches the other workspaces: sidebar, Menu button, Hide menu, page divs', () => {
  assert.match(html, /<nav class="bar" id="bar"/);
  assert.match(html, /class="sb-brand">Calculator Workspace/);
  assert.match(html, /id="menu" aria-expanded="false"/);
  assert.match(html, /id="hide"[\s\S]*Hide menu/);
  assert.match(html, /--sbw:216px/);
  assert.match(html, /\.bar\.mini/);
  assert.match(html, /max-height:860px/);
  assert.match(html, /min-width:700px\) and \(max-width:1259\.9px\)[^}]*repeat\(4/);
  assert.match(script, /d\.id = `t-\$\{key\}`/);
  assert.match(script, /aria-current', 'page'/);
  assert.match(script, /history\.replaceState\(null, '', `#\$\{key\}`\)/);
  assert.match(script, /\[data-go\]/);
});

test('news moved to Today, built with textContent, with its status line and marker', () => {
  assert.match(script, /newsModel\(globalThis\.NEWS/);
  assert.match(script, /News didn't load/);
  assert.match(script, /No news yet/);
  assert.match(script, /Watch last checked through/);
  assert.match(script, /not yet confirmed against primary sources/);
  const news = script.slice(script.indexOf('function renderNews'), script.indexOf('/* ---------- subject overview'));
  assert.doesNotMatch(news, /innerHTML/, 'news text comes from the open web');
});

test('text the user types is escaped before it reaches the page', () => {
  for (const field of ['q.text', 'ps.notes', 'page.title', 'page.body', 'n.title']) {
    const raw = new RegExp(`\\$\\{${field.replace('.', '\\.')}\\}`);
    assert.doesNotMatch(script, raw, `${field} is inserted unescaped`);
  }
  assert.match(script, /M\.markdown\(ta\.value\)/);
});

test('the key idea shows the session promise until it is written', () => {
  assert.match(script, /data-pending="session"/);
  assert.match(script, /KEY_IDEA_PENDING/);
});

test('the check ledger and the old calculator are kept and linked', async () => {
  await access(new URL('../../web/checks.html', import.meta.url));
  await access(new URL('../../web/calculator.html', import.meta.url));
  assert.match(script, /href="checks\.html"/);
  const ledger = await read('checks.html');
  assert.match(ledger, /<title>Check ledger<\/title>/);
  assert.match(ledger, /href="\.\/index\.html"/);
});

test('the old lesson pages and their scaffolding are gone', async () => {
  for (const f of ['lessons.js', 'lesson-model.js', 'lesson-header.js', 'lessons/euler.html', 'lessons/jacobian.html', 'lessons/sendov.html', 'lessons/navier-stokes.html']) {
    await assert.rejects(access(new URL(`../../web/${f}`, import.meta.url)), `${f} should be removed`);
  }
});
