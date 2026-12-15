import test from 'node:test';
import assert from 'node:assert/strict';

await import('../../web/workspace-data.js');
await import('../../web/workspace-model.js');
const { WORKSPACE: DATA, TRUST_LABELS, workspaceModel: M } = globalThis;
const NOW = Date.parse('2026-12-14T12:00:00Z');
const daysAgo = (n) => new Date(NOW - n * 86400000).toISOString();

// A small DATA of its own, so these tests don't move when the content changes.
const MINI = {
  subjects: [{ id: 's1', name: 'One', blurb: '' }, { id: 's2', name: 'Two', blurb: '' }],
  topics: [
    { id: 'a', name: 'A', blurb: '', depends_on: [] },
    { id: 'b', name: 'B', blurb: '', depends_on: ['a'] },
    { id: 'c', name: 'C', blurb: '', depends_on: ['b'] },
    { id: 'z', name: 'Z', blurb: '', depends_on: [] },
  ],
  problems: [
    { id: 'p1', subject: 's1', title: 'P one', field: 'Alg', status: 'open', difficulty_to_understand: 2, prerequisites: ['c'], related: ['p2'], sections: { approaches: [{ year: 2000, who: 'X', what: 'later' }, { year: 1900, who: 'Y', what: 'first' }], sources: [{ title: 'S', url: 'https://x.org/s', kind: 'primary' }] } },
    { id: 'p2', subject: 's1', title: 'P two', field: 'Geo', status: 'solved', difficulty_to_understand: 4, prerequisites: ['b', 'z'], related: [], sections: { approaches: [], sources: [{ title: 'S', url: 'https://x.org/s', kind: 'primary' }, { title: 'T', url: 'https://x.org/t', kind: 'secondary' }] } },
    { id: 'p3', subject: 's2', title: 'P three', field: 'Alg', status: 'open', difficulty_to_understand: 1, prerequisites: ['z'], related: [], sections: { approaches: [], sources: [] } },
  ],
};

test('normalizeState repairs junk, clamps numbers and keeps ids DATA no longer has', () => {
  const s = M.normalizeState({
    problems: {
      gone: { grasp: 3, notes: 'kept' },
      p1: { grasp: 9, depth: { plain: 7, formal: -1 }, notes: 5, questions: [{ text: 'Why?', created: daysAgo(1) }, { text: '  ' }, 'junk'] },
    },
    topics: { a: true, b: 'yes' },
    notebook: [{ title: 'N', body: 'B', tags: ['p1', 3] }, null],
    ui: { mini: true, closed: { s1: true, s2: 'x' } },
  });
  assert.equal(s.problems.gone.notes, 'kept');
  assert.equal(s.problems.p1.grasp, 5);
  assert.deepEqual(s.problems.p1.depth, { plain: 3, formal: 0 });
  assert.equal(s.problems.p1.notes, '');
  assert.equal(s.problems.p1.questions.length, 1);
  assert.deepEqual(s.topics, { a: true });
  assert.deepEqual(s.notebook[0].tags, ['p1']);
  assert.equal(s.notebook.length, 1);
  assert.deepEqual(s.ui, { mini: true, closed: { s1: true } });
  assert.deepEqual(M.normalizeState(null), M.emptyState());
  assert.deepEqual(M.normalizeState('nonsense'), M.emptyState());
});

test('export then import gives back the same progress', () => {
  const s = M.normalizeState({
    problems: { p1: { grasp: 4, depth: { plain: 2 }, notes: 'n $x^2$', questions: [{ id: 'q1', text: 'Q', created: daysAgo(3), resolved: null }], lastStudied: daysAgo(1) } },
    topics: { b: true },
    notebook: [{ id: 'n1', title: 'T', body: 'B', tags: ['p1'], updated: daysAgo(2) }],
    ui: { mini: true, closed: {} },
  });
  const r = M.importState(M.exportState(s));
  assert.equal(r.ok, true);
  assert.deepEqual(r.state, s);
});

test('import refuses bad input with a message and never throws', () => {
  for (const bad of ['', '{', '[]', '{"problems":{}}', 'null']) {
    const r = M.importState(bad);
    assert.equal(r.ok, false, bad);
    assert.ok(r.message, bad);
  }
});

test('open questions: newest first, resolved ones left out, overdue after 14 days', () => {
  const s = M.normalizeState({ problems: {
    p1: { questions: [{ id: 'old', text: 'old', created: daysAgo(20) }, { id: 'done', text: 'done', created: daysAgo(1), resolved: daysAgo(0) }] },
    p2: { questions: [{ id: 'new', text: 'new', created: daysAgo(2) }] },
  } });
  const qs = M.openQuestions(MINI, s, NOW);
  assert.deepEqual(qs.map((q) => q.id), ['new', 'old']);
  assert.deepEqual(qs.map((q) => q.overdue), [false, true]);
  const menu = M.menuModel(MINI, s, NOW);
  assert.equal(menu.overdue, true);
  const items = menu.groups.flatMap((g) => g.items);
  assert.deepEqual(items.find((i) => i.key === 'p1').badge, { count: 1, overdue: true });
  assert.deepEqual(items.find((i) => i.key === 'p2').badge, { count: 1, overdue: false });
});

test('the menu is built from DATA: Today, one group per subject with an Overview, then Tools', () => {
  const m = M.menuModel(MINI, M.emptyState(), NOW);
  assert.deepEqual(m.groups.map((g) => g.heading), [null, 'One', 'Two', 'Tools']);
  assert.deepEqual(m.groups[1].items.map((i) => i.key), ['ov-s1', 'p1', 'p2']);
  assert.equal(m.groups[1].collapsible, false);
  const big = { ...MINI, problems: Array.from({ length: 10 }, (_, i) => ({ ...MINI.problems[0], id: `x${i}` })) };
  assert.equal(M.menuModel(big, M.emptyState(), NOW).groups[1].collapsible, true, 'more than 8 problems collapse');
});

test('adding a subject with 10 problems is a data change only', () => {
  const extra = {
    ...MINI,
    subjects: [...MINI.subjects, { id: 'nt', name: 'Number theory', blurb: '' }],
    problems: [...MINI.problems, ...Array.from({ length: 10 }, (_, i) => ({ ...MINI.problems[2], id: `nt${i}`, subject: 'nt', title: `NT ${i}` }))],
  };
  const m = M.menuModel(extra, M.emptyState(), NOW);
  assert.equal(m.groups.find((g) => g.heading === 'Number theory').items.length, 11);
  assert.equal(M.overviewRows(extra, M.emptyState(), 'nt', NOW).length, 10);
  assert.equal(M.mapLayout(extra).rows[0].length, 13);
  assert.equal(M.resolveKey(extra, '#ov-nt'), 'ov-nt');
  assert.equal(M.resolveKey(extra, '#nt3'), 'nt3');
});

test('resolveKey falls back to Today for anything unknown', () => {
  assert.equal(M.resolveKey(MINI, ''), 'today');
  assert.equal(M.resolveKey(MINI, '#nope'), 'today');
  assert.equal(M.resolveKey(MINI, '#map'), 'map');
});

test('checkedHere only for a CONFIRMED committed verdict', () => {
  const p = { checked_here: 'euler/lander-parkin-1966' };
  assert.deepEqual(M.checkedHere(p, { results: [{ fixture: 'euler/lander-parkin-1966', verdict: 'CONFIRMED' }] }), { fixture: 'euler/lander-parkin-1966', verdict: 'CONFIRMED' });
  assert.equal(M.checkedHere(p, { results: [{ fixture: 'euler/lander-parkin-1966', verdict: 'REFUTED' }] }), null);
  assert.equal(M.checkedHere(p, undefined), null);
  assert.equal(M.checkedHere({ checked_here: null }, { results: [] }), null);
});

test('trustView gives the label text and whether it is confirmed', () => {
  const t = M.trustView({ trust: { label: 'unverified', confirmed: false } }, TRUST_LABELS);
  assert.deepEqual(t, { text: 'Unverified claim', unverified: true, confirmed: false, about: null });
  assert.equal(M.trustView({ trust: null }, TRUST_LABELS), null);
});

test('overview rows filter by text and status, and sort both ways', () => {
  const s = M.normalizeState({ problems: { p2: { grasp: 3 } } });
  const rows = M.overviewRows(MINI, s, 's1', NOW);
  assert.deepEqual(rows.map((r) => r.id), ['p1', 'p2']);
  assert.equal(rows[1].grasp, 3);
  assert.deepEqual(M.filterRows(rows, 'geo', '').map((r) => r.id), ['p2']);
  assert.deepEqual(M.filterRows(rows, '', 'open').map((r) => r.id), ['p1']);
  assert.deepEqual(M.sortRows(rows, 'difficulty', 'desc').map((r) => r.id), ['p2', 'p1']);
  assert.deepEqual(M.sortRows(rows, 'grasp', 'asc').map((r) => r.id), ['p1', 'p2']);
});

test('prerequisites: closure, dependents, ranking by unfinished problems unlocked', () => {
  assert.deepEqual([...M.closureOf(MINI, ['c'])].sort(), ['a', 'b', 'c']);
  assert.deepEqual(M.dependentsOf(MINI, 'a'), ['p1', 'p2']);
  assert.deepEqual(M.dependentsOf(MINI, 'z'), ['p2', 'p3']);
  const ranked = M.rankTopics(MINI, M.emptyState());
  assert.deepEqual(ranked.map((t) => [t.id, t.unlocks]), [['a', 2], ['b', 2], ['z', 2], ['c', 1]]);
  // A finished problem (grasp 5) and a done topic drop out.
  const s = M.normalizeState({ problems: { p2: { grasp: 5 } }, topics: { a: true } });
  assert.deepEqual(M.rankTopics(MINI, s).map((t) => [t.id, t.unlocks]), [['b', 1], ['c', 1], ['z', 1]]);
  assert.deepEqual(M.rankTopics(MINI, M.emptyState(), 's2').map((t) => t.id), ['z']);
});

test('map layout: problems on top, every topic below whatever needs it', () => {
  const lay = M.mapLayout(MINI);
  assert.deepEqual(lay.rows[0].map((n) => n.id), ['p1', 'p2', 'p3']);
  const rowOf = new Map(lay.rows.flatMap((r, i) => r.map((n) => [n.id, i])));
  for (const e of lay.edges) assert.ok(rowOf.get(e.to) > rowOf.get(e.from), `${e.from} → ${e.to}`);
  assert.deepEqual(M.mapLayout(MINI, 's2').rows.flat().map((n) => n.id), ['p3', 'z']);
});

test('the real DATA lays out without cycles and every edge points down', () => {
  const lay = M.mapLayout(DATA);
  const rowOf = new Map(lay.rows.flatMap((r, i) => r.map((n) => [n.id, i])));
  for (const e of lay.edges) assert.ok(rowOf.get(e.to) > rowOf.get(e.from), `${e.from} → ${e.to}`);
});

test('Today: counts, the three most recent, the next topic and the questions', () => {
  const s = M.normalizeState({
    problems: {
      p1: { grasp: 2, lastStudied: daysAgo(3) },
      p2: { grasp: 4, lastStudied: daysAgo(1), questions: [{ id: 'q', text: 'Q', created: daysAgo(1) }] },
      p3: { lastStudied: daysAgo(2) },
    },
    topics: { a: true },
  });
  const t = M.todayModel(MINI, s, NOW);
  assert.equal(t.inProgress, 3);
  assert.equal(t.averageGrasp, 3);
  assert.equal(t.openQuestions, 1);
  assert.deepEqual([t.topicsDone, t.topicsTotal], [1, 4]);
  assert.deepEqual(t.recent.map((r) => r.id), ['p2', 'p3', 'p1']);
  assert.equal(t.nextTopic.id, 'b'); // b and z both unlock two; ties go by name
  const empty = M.todayModel(MINI, M.emptyState(), NOW);
  assert.equal(empty.averageGrasp, null);
  assert.deepEqual(empty.recent, []);
});

test('sources: each URL once, under the first problem that cites it, noting the others', () => {
  const g = M.sourcesModel(MINI);
  assert.deepEqual(g.map((x) => x.id), ['p1', 'p2']);
  assert.deepEqual(g[0].sources.map((s) => [s.url, s.alsoIn]), [['https://x.org/s', ['P two']]]);
  assert.deepEqual(g[1].sources.map((s) => s.url), ['https://x.org/t']);
});

test('timeline is in year order', () => {
  assert.deepEqual(M.timeline(MINI.problems[0]).map((a) => a.year), [1900, 2000]);
});

test('markdown escapes everything before formatting', () => {
  const html = M.markdown('# Head\n**bold** and *it* <script>alert(1)</script>\n\n- one\n- two\n\n[link](https://x.org) [bad](javascript:alert(1)) $x^2$');
  assert.match(html, /<h4>Head<\/h4>/);
  assert.match(html, /<b>bold<\/b>/);
  assert.match(html, /<i>it<\/i>/);
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /<script/);
  assert.match(html, /<ul><li>one<\/li><li>two<\/li><\/ul>/);
  assert.match(html, /<a href="https:\/\/x\.org" rel="noreferrer">link<\/a>/);
  assert.doesNotMatch(html, /href="javascript/);
  assert.match(html, /\$x\^2\$/);
  assert.equal(M.markdown(''), '');
});
