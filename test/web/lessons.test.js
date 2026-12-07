import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

// These are browser scripts that assign to globalThis; importing them runs them.
await import('../../web/lessons.js');
await import('../../web/lesson-model.js');
const { LESSONS, TRUST_LABELS, pathModel, lessonHeaderModel } = globalThis;

test('lessons are six, positions 1-6, labels known, every lesson sourced', () => {
  assert.deepEqual(LESSONS.map((l) => l.slug), ['euler', 'jacobian', 'sendov', 'navier-stokes', 'riemann-hypothesis', 'matrix-multiplication']);
  assert.deepEqual(LESSONS.map((l) => l.position), [1, 2, 3, 4, 5, 6]);
  for (const l of LESSONS) {
    assert.ok(l.label in TRUST_LABELS, l.slug);
    assert.ok(l.sources.length >= 1 && l.sources.every((s) => /^https:\/\//.test(s.url)), l.slug);
  }
});

test('every available lesson has a page; no unavailable lesson is linked', async () => {
  for (const p of pathModel(LESSONS)) {
    if (p.href) await access(new URL(`../../web/${p.href}`, import.meta.url));
    else assert.equal(LESSONS.find((l) => l.slug === p.slug).available, false);
  }
});

test('checkedHere names a fixture whose committed verdict is CONFIRMED', async () => {
  const committed = JSON.parse(await readFile(new URL('../../results.json', import.meta.url), 'utf8'));
  for (const l of LESSONS.filter((x) => x.checkedHere)) {
    assert.equal(committed.results.find((r) => r.fixture === l.checkedHere)?.verdict, 'CONFIRMED', l.slug);
  }
});

test('badge only for CONFIRMED; absent results or a non-confirmed fixture give none', () => {
  const ok = { results: [{ fixture: 'euler/lander-parkin-1966', verdict: 'CONFIRMED' }] };
  assert.deepEqual(lessonHeaderModel(LESSONS, ok, 'euler').checkedHere, { fixture: 'euler/lander-parkin-1966', verdict: 'CONFIRMED' });
  assert.equal(lessonHeaderModel(LESSONS, undefined, 'euler').checkedHere, null);
  assert.equal(lessonHeaderModel(LESSONS, { results: [{ fixture: 'euler/lander-parkin-1966', verdict: 'REFUTED' }] }, 'euler').checkedHere, null);
  assert.equal(lessonHeaderModel(LESSONS, { results: [] }, 'euler').checkedHere, null);
});

test('prev/next skip unavailable lessons; ends have none', () => {
  const lessons = LESSONS.map((l) => ({ ...l, available: true }));
  assert.equal(lessonHeaderModel(lessons, undefined, 'euler').prev, null);
  assert.equal(lessonHeaderModel(lessons, undefined, 'matrix-multiplication').next, null);
  assert.equal(lessonHeaderModel(LESSONS, undefined, 'navier-stokes').next, null); // 5 and 6 have no page yet
  assert.equal(lessonHeaderModel(lessons, undefined, 'euler').next.href, 'jacobian.html');
  assert.equal(lessonHeaderModel(LESSONS, undefined, 'euler').next.href, 'jacobian.html'); // P3: all four lessons live
});

test('labelText and confirmed come through for every lesson', () => {
  const p = pathModel(LESSONS);
  assert.equal(p[0].labelText, 'Refereed');
  assert.equal(p[3].labelText, 'Unverified claim');
  assert.equal(p[3].confirmed, true); // P4: confirmed against primary sources (docs/sources/navier-stokes.md)
});

test('homeModel: AI-era results newest first, background lessons apart', () => {
  const { results, startHere } = globalThis.homeModel(LESSONS);
  assert.deepEqual(startHere.map((p) => p.slug), ['euler']);
  assert.ok(!results.some((p) => p.startHere));
  const dates = results.map((p) => p.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.equal(results[0].slug, 'matrix-multiplication');
  for (const l of LESSONS) assert.match(l.date, /^\d{4}(-\d{2}(-\d{2})?)?$/, l.slug);
});

test('homeModel breaks a date tie by path position, later first', () => {
  const tied = LESSONS.map((l) => ({ ...l, date: '2026-01' }));
  const slugs = globalThis.homeModel(tied).results.map((p) => p.slug);
  assert.deepEqual(slugs, ['matrix-multiplication', 'riemann-hypothesis', 'navier-stokes', 'sendov', 'jacobian']);
});

test('the summary box shows a source that was read, and links the label', () => {
  for (const l of LESSONS) {
    const m = lessonHeaderModel(LESSONS, undefined, l.slug);
    assert.equal(m.labelId, l.label);
    assert.ok(l.sources.includes(m.mainSource), l.slug);
  }
  // Alpöge's X post was blocked to automated fetching, so the Jacobian box
  // points at the Isabelle entry that was read.
  assert.match(lessonHeaderModel(LESSONS, undefined, 'jacobian').mainSource.url, /isa-afp\.org/);
});

test('ledgerModel groups checks by result in home order, every fixture once', async () => {
  const results = JSON.parse(await readFile(new URL('../../results.json', import.meta.url), 'utf8'));
  const { lessonGroups, unlessoned } = globalThis.ledgerModel(LESSONS, results);
  assert.deepEqual(lessonGroups.map((g) => g.problem), ['jacobian', 'euler']);
  assert.deepEqual(lessonGroups.map((g) => g.href), ['lessons/jacobian.html', 'lessons/euler.html']);
  assert.deepEqual(unlessoned.map((g) => [g.problem, g.href]), [['dgg', null]]);
  // Reporting accuracy: never a bare "dgg", never the DGG theorem.
  assert.match(unlessoned[0].title, /Goemans' cost conjecture/);
  const shown = [...lessonGroups, ...unlessoned].flatMap((g) => g.rows.map((r) => r.fixture));
  assert.deepEqual([...shown].sort(), results.results.map((r) => r.fixture).sort());
  const anchors = shown.map(globalThis.fixtureAnchor);
  assert.equal(new Set(anchors).size, anchors.length);
  assert.equal(globalThis.fixtureAnchor('jacobian/alpoge-2026'), 'jacobian-alpoge-2026');
});

test('the "Checked here" badge lands on its own row of the ledger', async () => {
  const src = await readFile(new URL('../../web/lesson-header.js', import.meta.url), 'utf8');
  assert.match(src, /\.\.\/checks\.html#\$\{globalThis\.fixtureAnchor\(m\.checkedHere\.fixture\)\}/);
  const ledger = await readFile(new URL('../../web/checks.html', import.meta.url), 'utf8');
  assert.match(ledger, /<script src="\.\/results\.js"><\/script>\s*<script src="\.\/lessons\.js"><\/script>\s*<script src="\.\/lesson-model\.js"><\/script>/);
  assert.match(ledger, /ledgerModel\(globalThis\.LESSONS, report\)/);
  assert.match(ledger, /tr\.id = fixtureAnchor\(r\.fixture\)/);
});

test('lesson-header.js imports in Node without touching the DOM', async () => {
  await import('../../web/lesson-header.js');
  assert.equal(typeof globalThis.renderLessonHeader, 'function');
  const src = await readFile(new URL('../../web/lesson-header.js', import.meta.url), 'utf8');
  assert.match(src, /byline/);
});

test('every lesson has a date and claimants, and the header shows them', () => {
  for (const l of LESSONS) {
    assert.ok(typeof l.announced === 'string' && l.announced.trim(), l.slug);
    assert.ok(typeof l.claimants === 'string' && l.claimants.trim(), l.slug);
    assert.equal(lessonHeaderModel(LESSONS, undefined, l.slug).byline, `${l.claimants} · ${l.announced}`);
  }
});

test('navigation skips unavailable Jacobian: euler → sendov → navier-stokes', () => {
  const lessons = LESSONS.map((l) => ({ ...l, available: l.slug !== 'jacobian' }));
  assert.equal(lessonHeaderModel(lessons, undefined, 'euler').next.href, 'sendov.html');
  assert.equal(lessonHeaderModel(lessons, undefined, 'sendov').prev.href, 'euler.html');
  assert.equal(lessonHeaderModel(lessons, undefined, 'sendov').next.href, 'navier-stokes.html');
  assert.equal(lessonHeaderModel(lessons, undefined, 'navier-stokes').prev.href, 'sendov.html');
});

test('a confirmed label cites at least one source that is not Wikipedia', () => {
  for (const l of LESSONS.filter((x) => x.confirmed)) {
    assert.ok(l.sources.some((s) => !/wikipedia\.org/.test(s.url)), l.slug);
  }
});

test('Navier–Stokes stays an Unverified claim', () => {
  assert.equal(LESSONS.find((l) => l.slug === 'navier-stokes').label, 'unverified');
});

test('Jacobian metadata is confirmed from primary sources', () => {
  const j = LESSONS.find((l) => l.slug === 'jacobian');
  assert.equal(j.label, 'computer-checked');
  assert.equal(j.confirmed, true);
  assert.match(j.title, /dimension ≥ 3/);
  const urls = j.sources.map((s) => s.url).join(' ');
  assert.match(urls, /isa-afp\.org\/entries\/Jacobian_Counterexample/);
  assert.match(urls, /x\.com\/__alpoge__\/status\/2079028340955197566/);
  assert.match(urls, /github\.com\/(DrAlexHarrison\/jacobian-anatomy|deancureton\/jacobian)/);
});

// Every step on the home path carries the same facts in the same order, so the
// path reads as a ledger: what kind of claim, when, and who made it.
test('pathModel gives every step its kind, date and claimants', () => {
  for (const p of pathModel(LESSONS)) {
    assert.ok(['Proof', 'Counterexample'].includes(p.kindText), p.slug);
    assert.ok(typeof p.announced === 'string' && p.announced.trim() !== '', p.slug);
    assert.ok(typeof p.claimants === 'string' && p.claimants.trim() !== '', p.slug);
  }
});

test('Riemann hypothesis: on the path, computer-checked, not yet a lesson', () => {
  const rh = LESSONS.find((l) => l.slug === 'riemann-hypothesis');
  assert.equal(rh.available, false);
  assert.equal(rh.label, 'computer-checked');
  assert.equal(rh.confirmed, false); // flips when docs/sources/riemann-hypothesis.md exists
  assert.match(rh.claimants, /Alpöge/);
  assert.match(rh.claimants, /Claude/);
  assert.match(rh.sources[0].url, /^https:\/\/alpo\.ge\//); // primary source first
});

// The lower bound has no independent check yet, and OpenAI's Lean covers only
// division-free circuits, so this is a claim and must read like one.
test('matrix multiplication: an unverified claim, never "solved"', () => {
  const mm = LESSONS.find((l) => l.slug === 'matrix-multiplication');
  assert.equal(mm.available, false);
  assert.equal(mm.label, 'unverified');
  assert.equal(mm.confirmed, false);
  assert.doesNotMatch(`${mm.title} ${mm.blurb}`, /\b(solved|proved|proven)\b/i);
  assert.match(mm.sources[0].url, /openai\/math/);
});
