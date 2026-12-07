// Pure functions from lesson data (+ the verifier's results) to what the pages
// render. No DOM here, so Node tests call exactly what the browser calls.

const KIND_TEXT = { proof: 'Proof', counterexample: 'Counterexample' };

globalThis.pathModel = function pathModel(lessons) {
  return [...lessons]
    .sort((a, b) => a.position - b.position)
    .map((l) => ({
      slug: l.slug,
      title: l.title,
      blurb: l.blurb,
      position: l.position,
      kindText: KIND_TEXT[l.kind] ?? 'Other',
      announced: l.announced,
      claimants: l.claimants,
      date: l.date,
      startHere: Boolean(l.startHere),
      labelId: l.label,
      labelText: globalThis.TRUST_LABELS[l.label],
      confirmed: l.confirmed,
      href: l.available ? `lessons/${l.slug}.html` : null,
    }));
};

// Home: the AI-era results newest first, and background lessons apart under
// "Start here". Dates are YYYY, YYYY-MM or YYYY-MM-DD, so plain string order
// is date order; a tie falls back to path position, later first.
globalThis.homeModel = function homeModel(lessons) {
  const steps = globalThis.pathModel(lessons);
  const results = steps
    .filter((p) => !p.startHere)
    .sort((a, b) => (a.date === b.date ? b.position - a.position : a.date < b.date ? 1 : -1));
  return { results, startHere: steps.filter((p) => p.startHere) };
};

globalThis.lessonHeaderModel = function lessonHeaderModel(lessons, results, slug) {
  const ordered = [...lessons].sort((a, b) => a.position - b.position);
  const i = ordered.findIndex((l) => l.slug === slug);
  const lesson = ordered[i];

  // "Checked here" only when the verifier itself says CONFIRMED for the named
  // fixture. Missing results, a missing row, or any other verdict: no badge.
  let checkedHere = null;
  if (lesson.checkedHere && results && Array.isArray(results.results)) {
    const row = results.results.find((r) => r.fixture === lesson.checkedHere);
    if (row && row.verdict === 'CONFIRMED') {
      checkedHere = { fixture: row.fixture, verdict: row.verdict };
    }
  }

  // Back/next link only to lessons that exist, so navigation never 404s.
  const link = (l) => (l ? { slug: l.slug, title: l.title, href: `${l.slug}.html` } : null);
  const prev = ordered.slice(0, i).reverse().find((l) => l.available);
  const next = ordered.slice(i + 1).find((l) => l.available);

  return {
    title: lesson.title,
    byline: `${lesson.claimants} · ${lesson.announced}`,
    labelId: lesson.label,
    labelText: globalThis.TRUST_LABELS[lesson.label],
    confirmed: lesson.confirmed,
    checkedHere,
    mainSource: lesson.sources[lesson.mainSource ?? 0],
    prev: link(prev),
    next: link(next),
    sources: lesson.sources,
  };
};

// The ledger's row anchor for a fixture: "jacobian/alpoge-2026" becomes
// "jacobian-alpoge-2026", so a lesson's "Checked here" badge can land on its row.
globalThis.fixtureAnchor = function fixtureAnchor(fixture) {
  return fixture.replace(/[^A-Za-z0-9]+/g, '-');
};

// Checks that belong to no lesson yet. Named here so the ledger never shows a
// bare module name; DGG is Goemans' cost conjecture, not the DGG theorem.
const UNLESSONED_TITLES = { dgg: "Goemans' cost conjecture (unsplittable flow)" };

// The ledger grouped by result, in the home page's order: a module belongs to
// the lesson whose checkedHere fixture it holds. Modules with no lesson come
// last, under "Checked here, not yet a lesson". Row order within a module is
// the committed order.
globalThis.ledgerModel = function ledgerModel(lessons, results) {
  const byProblem = new Map();
  for (const r of results.results) {
    if (!byProblem.has(r.problem)) byProblem.set(r.problem, []);
    byProblem.get(r.problem).push(r);
  }
  const home = globalThis.homeModel(lessons);
  const lessonGroups = [];
  for (const p of [...home.results, ...home.startHere]) {
    const l = lessons.find((x) => x.slug === p.slug);
    const problem = l.checkedHere ? l.checkedHere.split('/')[0] : null;
    if (problem && byProblem.has(problem)) {
      lessonGroups.push({ problem, title: l.title, href: p.href, rows: byProblem.get(problem) });
      byProblem.delete(problem);
    }
  }
  const unlessoned = [...byProblem].map(([problem, rows]) => ({
    problem, title: UNLESSONED_TITLES[problem] ?? problem, href: null, rows,
  }));
  return { lessonGroups, unlessoned };
};
