import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// A classic browser script; importing it runs it and fills globalThis.
await import('../../web/workspace-data.js');
const { WORKSPACE: DATA, TRUST_LABELS, KEY_IDEA_PENDING, VISUAL_HTML } = globalThis;
const byId = (id) => DATA.problems.find((p) => p.id === id);
const strip = (html) => String(html || '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
// Everything a reader sees for one problem: title, status, brief, sections, timeline.
function textOf(p, extra = '') {
  const s = p.sections;
  return strip([p.title, p.status_label, p.brief, s.plain, s.formal, s.why_matters, s.why_hard,
    s.approaches_text, s.key_idea, s.still_open, s.people,
    ...s.approaches.map((a) => `${a.who}: ${a.what}.`), extra].join(' '));
}
const SECTION_KEYS = ['plain', 'formal', 'why_matters', 'why_hard', 'approaches', 'approaches_text', 'key_idea', 'still_open', 'people', 'questions', 'sources'];

test('every problem has the full shape, a known subject and real cross-references', () => {
  const subjects = new Set(DATA.subjects.map((s) => s.id));
  const topics = new Set(DATA.topics.map((t) => t.id));
  const ids = new Set(DATA.problems.map((p) => p.id));
  assert.equal(ids.size, DATA.problems.length, 'ids are unique');
  for (const p of DATA.problems) {
    assert.ok(subjects.has(p.subject), p.id);
    assert.ok(['open', 'solved', 'partial'].includes(p.status), p.id);
    assert.ok(Number.isInteger(p.difficulty_to_understand) && p.difficulty_to_understand >= 1 && p.difficulty_to_understand <= 5, p.id);
    assert.deepEqual(Object.keys(p.sections).sort(), SECTION_KEYS.slice().sort(), p.id);
    for (const t of p.prerequisites) assert.ok(topics.has(t), `${p.id} needs unknown topic ${t}`);
    for (const r of p.related) assert.ok(ids.has(r), `${p.id} relates to unknown ${r}`);
    for (const a of p.sections.approaches) assert.ok(Number.isInteger(a.year) && a.who && a.what, p.id);
    if (p.brief) assert.ok(p.brief_source, `${p.id}: a brief names its source`);
  }
});

test('topics depend only on known topics, with no cycles', () => {
  const byT = new Map(DATA.topics.map((t) => [t.id, t]));
  const visit = (id, path) => {
    assert.ok(!path.includes(id), `cycle: ${[...path, id].join(' → ')}`);
    for (const d of byT.get(id).depends_on) { assert.ok(byT.has(d), `${id} → ${d}`); visit(d, [...path, id]); }
  };
  for (const t of DATA.topics) visit(t.id, []);
});

test('every source has an https URL, a title and a kind', () => {
  for (const p of DATA.problems) {
    for (const s of p.sections.sources) {
      assert.match(s.url, /^https:\/\//, p.id);
      assert.ok(s.title, p.id);
      assert.ok(['primary', 'secondary'].includes(s.kind), `${p.id}: ${s.title}`);
    }
  }
});

// Teaching rule 4: the key idea is written only after a session; nothing guessed.
test('no key idea is filled yet, and the pending text is the session promise', () => {
  assert.equal(KEY_IDEA_PENDING, "We'll work this out together in a session.");
  for (const p of DATA.problems) assert.equal(p.sections.key_idea, null, p.id);
  for (const p of DATA.problems) assert.doesNotMatch(JSON.stringify(p), /DRAFT/, p.id);
});

test('trust labels are known; a confirmed label cites a source that is not Wikipedia', () => {
  for (const p of DATA.problems.filter((x) => x.trust)) {
    assert.ok(p.trust.label in TRUST_LABELS, p.id);
    if (p.trust.confirmed) assert.ok(p.sections.sources.some((s) => !/wikipedia\.org/.test(s.url)), p.id);
  }
  for (const p of DATA.problems.filter((x) => x.subject === 'ai-era')) assert.ok(p.trust, `${p.id}: AI-era results carry a trust label`);
});

test('checked_here names a fixture whose committed verdict is CONFIRMED', async () => {
  const committed = JSON.parse(await readFile(new URL('../../results.json', import.meta.url), 'utf8'));
  const named = DATA.problems.filter((p) => p.checked_here);
  assert.deepEqual(named.map((p) => p.id).sort(), ['euler', 'jacobian']);
  for (const p of named) assert.equal(committed.results.find((r) => r.fixture === p.checked_here)?.verdict, 'CONFIRMED', p.id);
});

// The Clay pages, read 2026-12-14, are the only authority on Millennium status.
test('Millennium statuses are Clay\'s own words, and only Poincaré is solved', () => {
  const mil = DATA.problems.filter((p) => p.subject === 'millennium');
  assert.equal(mil.length, 7);
  const label = Object.fromEntries(mil.map((p) => [p.id, p.status_label]));
  assert.deepEqual(label, {
    riemann: 'Active (Clay)', 'p-vs-np': 'Unsolved (Clay)', 'navier-stokes': 'Active (Clay)',
    'yang-mills': 'Unsolved (Clay)', hodge: 'Unsolved (Clay)', bsd: 'Unsolved (Clay)', poincare: 'Solved (Clay)',
  });
  assert.deepEqual(mil.filter((p) => p.status === 'solved').map((p) => p.id), ['poincare']);
  for (const p of mil) assert.ok(p.sections.sources.some((s) => /^https:\/\/www\.claymath\.org\/millennium\//.test(s.url)), p.id);
});

test('the Riemann AI claim is shown as a claim, never as confirmed', () => {
  const r = byId('riemann');
  assert.equal(r.status, 'open');
  assert.equal(r.trust.confirmed, false);
  assert.ok(r.sections.approaches.find((a) => a.year === 2026).claim);
});

// ---------- Navier–Stokes: CLAUDE.md Reporting Accuracy (ported from the lesson tests) ----------
test('Navier–Stokes: forced, disputed, the Clay two-year rule, and never "solved"', () => {
  const ns = byId('navier-stokes');
  const text = textOf(ns);
  assert.match(text, /forced/i);
  assert.match(text, /disputed/i);
  assert.match(text, /two years/i);
  assert.doesNotMatch(text, /\b(solved|proved|proven)\b/i);
  assert.match(text, /Can anyone check it yet\?/);
  assert.equal(ns.trust.label, 'unverified');
  assert.equal(ns.trust.confirmed, true);
  const urls = ns.sections.sources.map((s) => s.url).join(' ');
  assert.match(urls, /cdn\.openai\.com/);
  assert.match(urls, /claymath\.org/);
  assert.match(urls, /cims\.nyu\.edu\/~tristanb\/statement\.pdf/);
});

test('Navier–Stokes: Clay is quoted describing the announcement, not judging it', () => {
  const text = textOf(byId('navier-stokes'));
  assert.match(text, /the announcement that the Navier-Stokes problem has apparently been settled/);
  assert.equal((text.match(/settled/g) || []).length, 1, 'any other "settled" reads as a verdict');
});

test('Navier–Stokes: the priority dispute and the Lean critique stay as corrected', () => {
  const text = textOf(byId('navier-stokes'));
  assert.doesNotMatch(text, /The same day/);
  assert.match(text, /evening of 7 September/);
  assert.match(text, /tipped/);
  assert.doesNotMatch(text, /Buckmaster has said OpenAI learned/);
  assert.doesNotMatch(text, /had those results on 15 August/);
  assert.match(text, /Boussinesq and Euler results on 15 August/);
  assert.doesNotMatch(text, /slightly different|step by step/);
  assert.match(text, /does not correspond to its written proof/);
  assert.doesNotMatch(text, /People outside OpenAI have rebuilt it/);
  assert.doesNotMatch(text, /small region/);
  assert.match(text, /limited region/);
  assert.match(text, /thick or sticky/);
  assert.doesNotMatch(text, /a blow-up happens at a single point/);
  assert.doesNotMatch(text, /A real fluid can.t do that/);
});

// ---------- Jacobian: the dimension qualifier (CLAUDE.md Reporting Accuracy) ----------
test('Jacobian: title, status and brief carry the dimension qualifier', () => {
  const j = byId('jacobian');
  assert.match(j.title, /dimension ≥ 3/);
  assert.match(j.status_label, /dimension ≥ 3/);
  assert.match(j.status_label, /planar case open/);
  assert.match(strip(j.brief), /two-dimensional case is still open/);
  assert.equal(j.trust.label, 'computer-checked');
  assert.equal(j.trust.confirmed, true);
});

test('Jacobian: every refutation sentence keeps the qualifier', () => {
  const text = textOf(byId('jacobian'), VISUAL_HTML.jacobian);
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if (/\b(refut|disprov|false|broke|breaks|broken)/i.test(sentence) && /conjecture|guess/i.test(sentence)) {
      assert.match(sentence, /dimension|3D|three dimensions|two-dimensional/i, sentence);
    }
  }
});

test('Jacobian: map facts and wording say no more than the dossier', () => {
  const j = byId('jacobian');
  const text = textOf(j, VISUAL_HTML.jacobian);
  for (const fact of [/−2/, /13\/2/, /−1\/4/, /Keller/, /1939/]) assert.match(text, fact);
  assert.doesNotMatch(text, /\b(solved|proven)\b/i);
  assert.doesNotMatch(text, /independent/i, 'the formal checks cite and audit each other');
  assert.doesNotMatch(j.sections.sources.map((s) => s.title).join(' '), /independent/i);
  assert.match(text, /Isabelle write-up says the announcement credits/);
  assert.doesNotMatch(text, /you just did/i);
  assert.match(text, /we found no full write-up/i);
  assert.match(text, /that's its dimension/i);
  assert.match(text, /xy means x × y/);
  assert.match(text, /doubles/);
  assert.doesNotMatch(text, /✅|❌/);
  const urls = j.sections.sources.map((s) => s.url).join(' ');
  assert.match(urls, /isa-afp\.org\/entries\/Jacobian_Counterexample/);
  assert.match(urls, /x\.com\/__alpoge__\/status\/2079028340955197566/);
  assert.match(urls, /github\.com\/(DrAlexHarrison\/jacobian-anatomy|deancureton\/jacobian)/);
});

// ---------- Sendov ----------
test('Sendov: computer-checked, sourced, and the copy matches the sources', () => {
  const s = byId('sendov');
  assert.equal(s.trust.label, 'computer-checked');
  assert.equal(s.trust.confirmed, true);
  const urls = s.sections.sources.map((x) => x.url).join(' ');
  assert.match(urls, /github\.com\/teorth\/sendov/);
  assert.match(urls, /terrytao\.wordpress\.com\/2026\/08\/12/);
  assert.match(urls, /proofatlas\.ai/);
  const text = textOf(s, VISUAL_HTML.sendov);
  assert.doesNotMatch(text, /slightly stronger/);
  assert.match(text, /inside or on a circle of radius 1/);
  assert.match(text, /Mazur's own Lean check/);
  assert.match(text, /settled long ago/);
  assert.match(VISUAL_HTML.sendov, /rounded math, fine for seeing, not proof/);
  assert.doesNotMatch(VISUAL_HTML.sendov, /✅/);
});

// ---------- Euler ----------
test('Euler: refereed, checked here, and the calculator credits Frye', () => {
  const e = byId('euler');
  assert.equal(e.trust.label, 'refereed');
  assert.equal(e.checked_here, 'euler/lander-parkin-1966');
  assert.match(VISUAL_HTML.euler, /Frye/);
  assert.match(VISUAL_HTML.euler, /id="calc"/);
});

test('matrix multiplication stays unwritten and unconfirmed until its sources are read', () => {
  const m = byId('matrix-multiplication');
  assert.equal(m.brief, null);
  assert.equal(m.trust.label, 'unverified');
  assert.equal(m.trust.confirmed, false);
  assert.equal(m.sections.plain, null);
});

// ---------- Cryptography: docs/sources/cryptography.md, read 2026-12-14 ----------
test('cryptography: the RSA rumor stays a rumor, and nothing claims encryption is broken', () => {
  const f = byId('factoring');
  const l = byId('lattice-encryption');
  assert.equal(f.subject, 'cryptography');
  assert.equal(f.status, 'open');
  assert.match(f.status_label, /RSA-2048 not factored/);
  assert.equal(f.trust.label, 'unverified');
  for (const p of [f, l]) {
    const text = textOf(p);
    assert.doesNotMatch(text, /\b(is|was|been|got) (cracked|broken)\b|\b(cracked|broke) (RSA|encryption|the)\b/i, p.id);
    assert.ok(p.sections.approaches.some((a) => a.claim), `${p.id} marks the AI claim as a claim`);
  }
  const text = textOf(f);
  assert.match(text, /does not impact the security of deployed RSA-2048 keys/);
  assert.match(text, /I don't know how much to credit this/);
  assert.match(text, /no lab, paper or factored RSA-2048 key has been published/);
  assert.match(textOf(l), /requires vastly more computation than the best previously known attacks/);
  assert.equal(l.trust.confirmed, false, 'only the READMEs were read');
  for (const p of [f, l]) assert.match(p.brief_source, /docs\/sources\/cryptography\.md/);
});
