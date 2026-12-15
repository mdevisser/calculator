// Pure functions from WORKSPACE data plus the user's saved progress to what the
// workspace page renders. No DOM and no storage here, so Node tests call exactly
// what the page calls. A classic script: it assigns globalThis.workspaceModel.

(function () {
  const DAY = 86400000;
  const OVERDUE_DAYS = 14;
  const DEPTHS = ['Not started', 'Skimmed', 'Understood', 'Could explain'];
  const SECTION_ORDER = [
    ['plain', 'Plain English'],
    ['formal', 'Formal statement'],
    ['why_matters', 'Why it matters'],
    ['why_hard', "Why it's hard"],
    ['approaches', 'Approaches and partial results'],
    ['key_idea', 'The key idea'],
    ['people', 'Key people'],
    ['questions', 'My open questions'],
    ['sources', 'Sources'],
  ];
  // Sections that get a depth marker (questions and sources are lists, not reading).
  const DEPTH_SECTIONS = ['plain', 'formal', 'why_matters', 'why_hard', 'approaches', 'key_idea', 'people'];
  const STATUS_TEXT = { open: 'Open', solved: 'Solved', partial: 'Partly solved' };

  // ---------- saved progress ----------

  function emptyState() {
    return { v: 1, problems: {}, topics: {}, notebook: [], ui: { mini: false, closed: {} } };
  }

  const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const str = (x) => (typeof x === 'string' ? x : '');
  const isoOrNull = (x) => (typeof x === 'string' && !Number.isNaN(Date.parse(x)) ? x : null);
  const clampInt = (x, lo, hi) => (Number.isInteger(x) ? Math.min(hi, Math.max(lo, x)) : lo);

  // Turns anything (storage contents, an imported file) into a well-formed state.
  // Ids that DATA no longer has are kept, so a DATA update never loses progress.
  function normalizeState(raw) {
    const s = emptyState();
    if (!isObj(raw)) return s;
    if (isObj(raw.problems)) {
      for (const [id, p] of Object.entries(raw.problems)) {
        if (!isObj(p)) continue;
        const depth = {};
        if (isObj(p.depth)) for (const [k, v] of Object.entries(p.depth)) depth[k] = clampInt(v, 0, 3);
        s.problems[id] = {
          grasp: clampInt(p.grasp, 0, 5),
          depth,
          notes: str(p.notes),
          questions: Array.isArray(p.questions)
            ? p.questions.filter((q) => isObj(q) && str(q.text).trim()).map((q) => ({
              id: str(q.id) || `q${Math.abs(hash(q.text + q.created))}`,
              text: str(q.text),
              created: isoOrNull(q.created) || new Date(0).toISOString(),
              resolved: isoOrNull(q.resolved),
            }))
            : [],
          lastStudied: isoOrNull(p.lastStudied),
        };
      }
    }
    if (isObj(raw.topics)) for (const [id, v] of Object.entries(raw.topics)) if (v === true) s.topics[id] = true;
    if (Array.isArray(raw.notebook)) {
      s.notebook = raw.notebook.filter(isObj).map((n, i) => ({
        id: str(n.id) || `n${i}`,
        title: str(n.title),
        body: str(n.body),
        tags: Array.isArray(n.tags) ? n.tags.filter((t) => typeof t === 'string') : [],
        updated: isoOrNull(n.updated) || new Date(0).toISOString(),
      }));
    }
    if (isObj(raw.ui)) {
      s.ui.mini = raw.ui.mini === true;
      if (isObj(raw.ui.closed)) for (const [k, v] of Object.entries(raw.ui.closed)) if (typeof v === 'boolean') s.ui.closed[k] = v;
    }
    return s;
  }

  function hash(t) {
    let h = 0;
    for (const c of String(t)) h = (h * 31 + c.codePointAt(0)) | 0;
    return h;
  }

  function problemState(state, id) {
    return state.problems[id] || { grasp: 0, depth: {}, notes: '', questions: [], lastStudied: null };
  }

  function exportState(state) {
    return JSON.stringify({ app: 'calculator-workspace', ...normalizeState(state) }, null, 2);
  }

  // Never throws: bad input gives a plain-words message and leaves state alone.
  function importState(text) {
    let raw;
    try { raw = JSON.parse(text); } catch (e) { return { ok: false, message: "That isn't valid JSON." }; }
    if (!isObj(raw) || raw.app !== 'calculator-workspace') {
      return { ok: false, message: "That file isn't a workspace export." };
    }
    return { ok: true, state: normalizeState(raw) };
  }

  // ---------- questions ----------

  function openQuestions(data, state, now) {
    const out = [];
    for (const p of data.problems) {
      for (const q of problemState(state, p.id).questions) {
        if (q.resolved) continue;
        out.push({
          ...q,
          problemId: p.id,
          problemTitle: p.short || p.title,
          overdue: now - Date.parse(q.created) > OVERDUE_DAYS * DAY,
        });
      }
    }
    return out.sort((a, b) => (a.created < b.created ? 1 : a.created > b.created ? -1 : 0));
  }

  // ---------- menu ----------

  function menuModel(data, state, now) {
    const qs = openQuestions(data, state, now);
    const badge = (id) => {
      const mine = qs.filter((q) => q.problemId === id);
      return mine.length ? { count: mine.length, overdue: mine.some((q) => q.overdue) } : null;
    };
    const groups = [{ id: 'top', heading: null, items: [{ key: 'today', label: 'Today', badge: null }] }];
    for (const s of data.subjects) {
      const probs = data.problems.filter((p) => p.subject === s.id);
      groups.push({
        id: s.id,
        heading: s.name,
        collapsible: probs.length > 8,
        items: [{ key: `ov-${s.id}`, label: 'Overview', badge: null },
          ...probs.map((p) => ({ key: p.id, label: p.short || p.title, badge: badge(p.id) }))],
      });
    }
    groups.push({
      id: 'tools',
      heading: 'Tools',
      collapsible: false,
      items: [
        { key: 'map', label: 'Prerequisite map', badge: null },
        { key: 'notebook', label: 'Notebook', badge: null },
        { key: 'sources', label: 'Sources', badge: null },
        { key: 'data', label: 'Export and import', badge: null },
      ],
    });
    return { groups, overdue: qs.some((q) => q.overdue), openCount: qs.length };
  }

  // Which page a hash names, or Today.
  function resolveKey(data, hash) {
    const k = String(hash || '').replace(/^#/, '');
    const keys = new Set(['today', 'map', 'notebook', 'sources', 'data',
      ...data.subjects.map((s) => `ov-${s.id}`), ...data.problems.map((p) => p.id)]);
    return keys.has(k) ? k : 'today';
  }

  // ---------- trust and checks ----------

  // "Checked here" only when the named fixture's committed verdict is CONFIRMED.
  function checkedHere(problem, results) {
    if (!problem.checked_here || !results || !Array.isArray(results.results)) return null;
    const r = results.results.find((x) => x.fixture === problem.checked_here);
    return r && r.verdict === 'CONFIRMED' ? { fixture: r.fixture, verdict: r.verdict } : null;
  }

  function trustView(problem, labels) {
    if (!problem.trust) return null;
    return {
      text: labels[problem.trust.label] || labels.unverified,
      unverified: problem.trust.label === 'unverified',
      confirmed: problem.trust.confirmed === true,
      about: problem.trust.about || null,
    };
  }

  // ---------- overview ----------

  function overviewRows(data, state, subjectId, now) {
    const qs = openQuestions(data, state, now);
    return data.problems.filter((p) => p.subject === subjectId).map((p) => {
      const ps = problemState(state, p.id);
      return {
        id: p.id,
        title: p.title,
        field: p.field,
        status: p.status,
        statusText: p.status_label || STATUS_TEXT[p.status],
        difficulty: p.difficulty_to_understand,
        grasp: ps.grasp,
        lastStudied: ps.lastStudied,
        questions: qs.filter((q) => q.problemId === p.id).length,
      };
    });
  }

  function filterRows(rows, text, status) {
    const t = String(text || '').trim().toLowerCase();
    return rows.filter((r) => (!status || r.status === status)
      && (!t || r.title.toLowerCase().includes(t) || r.field.toLowerCase().includes(t)));
  }

  function sortRows(rows, key, dir) {
    const sign = dir === 'desc' ? -1 : 1;
    const val = (r) => (r[key] === null || r[key] === undefined ? '' : r[key]);
    return rows.slice().sort((a, b) => {
      const x = val(a), y = val(b);
      if (x === y) return a.title < b.title ? -1 : 1;
      return (x < y ? -1 : 1) * sign;
    });
  }

  // ---------- prerequisites ----------

  // Every topic a problem needs, directly or through other topics.
  function closureOf(data, topicIds) {
    const byId = new Map(data.topics.map((t) => [t.id, t]));
    const seen = new Set();
    const stack = [...topicIds];
    while (stack.length) {
      const id = stack.pop();
      if (seen.has(id) || !byId.has(id)) continue;
      seen.add(id);
      stack.push(...byId.get(id).depends_on);
    }
    return seen;
  }

  const unfinished = (state, p) => problemState(state, p.id).grasp < 5;

  // Problems that rely on a topic, directly or indirectly.
  function dependentsOf(data, topicId) {
    return data.problems.filter((p) => closureOf(data, p.prerequisites).has(topicId)).map((p) => p.id);
  }

  // Unfinished topics ranked by how many unfinished problems they unlock.
  function rankTopics(data, state, subjectId) {
    const probs = data.problems.filter((p) => (!subjectId || p.subject === subjectId) && unfinished(state, p));
    const closures = probs.map((p) => closureOf(data, p.prerequisites));
    return data.topics
      .filter((t) => !state.topics[t.id])
      .map((t) => ({ id: t.id, name: t.name, blurb: t.blurb, unlocks: closures.filter((c) => c.has(t.id)).length }))
      .filter((t) => t.unlocks > 0)
      .sort((a, b) => b.unlocks - a.unlocks || (a.name < b.name ? -1 : 1));
  }

  // Layers for the map: problems on top (layer 0); every topic sits one layer below
  // the lowest thing that needs it, so foundations end up at the bottom.
  function mapLayout(data, subjectId) {
    const probs = data.problems.filter((p) => !subjectId || p.subject === subjectId);
    const used = closureOf(data, probs.flatMap((p) => p.prerequisites));
    const topics = data.topics.filter((t) => used.has(t.id));
    const layer = new Map();
    const needers = (id) => [
      ...probs.filter((p) => p.prerequisites.includes(id)).map(() => 0),
      ...topics.filter((t) => t.depends_on.includes(id)).map((t) => t.id),
    ];
    const depth = (id, guard = 0) => {
      if (layer.has(id)) return layer.get(id);
      if (guard > 50) throw new Error(`prerequisite cycle at ${id}`);
      const d = 1 + Math.max(...needers(id).map((n) => (n === 0 ? 0 : depth(n, guard + 1))));
      layer.set(id, d);
      return d;
    };
    topics.forEach((t) => depth(t.id));
    const rows = [probs.map((p) => ({ id: p.id, name: p.short || p.title, kind: 'problem' }))];
    for (const t of topics) {
      const d = layer.get(t.id);
      (rows[d] = rows[d] || []).push({ id: t.id, name: t.name, kind: 'topic' });
    }
    const edges = [
      ...probs.flatMap((p) => p.prerequisites.filter((t) => used.has(t)).map((t) => ({ from: p.id, to: t }))),
      ...topics.flatMap((t) => t.depends_on.filter((d) => used.has(d)).map((d) => ({ from: t.id, to: d }))),
    ];
    return { rows: rows.filter(Boolean), edges };
  }

  // ---------- Today ----------

  function todayModel(data, state, now) {
    const states = data.problems.map((p) => ({ p, s: problemState(state, p.id) }));
    const rated = states.filter((x) => x.s.grasp > 0);
    const qs = openQuestions(data, state, now);
    return {
      inProgress: states.filter((x) => x.s.lastStudied || x.s.grasp > 0).length,
      averageGrasp: rated.length ? rated.reduce((a, x) => a + x.s.grasp, 0) / rated.length : null,
      openQuestions: qs.length,
      topicsDone: data.topics.filter((t) => state.topics[t.id]).length,
      topicsTotal: data.topics.length,
      recent: states.filter((x) => x.s.lastStudied)
        .sort((a, b) => (a.s.lastStudied < b.s.lastStudied ? 1 : -1))
        .slice(0, 3)
        .map((x) => ({ id: x.p.id, title: x.p.title, lastStudied: x.s.lastStudied, grasp: x.s.grasp })),
      nextTopic: rankTopics(data, state)[0] || null,
      questions: qs,
    };
  }

  function lastStudied(data, state) {
    let best = null;
    for (const p of data.problems) {
      const t = problemState(state, p.id).lastStudied;
      if (t && (!best || t > best.when)) best = { title: p.title, when: t };
    }
    return best;
  }

  // ---------- sources ----------

  // Every source once, under the first problem that cites it, noting the others.
  function sourcesModel(data) {
    const firstAt = new Map();
    const citedBy = new Map();
    for (const p of data.problems) {
      for (const s of p.sections.sources) {
        if (!citedBy.has(s.url)) citedBy.set(s.url, []);
        if (!citedBy.get(s.url).includes(p.short || p.title)) citedBy.get(s.url).push(p.short || p.title);
        if (!firstAt.has(s.url)) firstAt.set(s.url, p.id);
      }
    }
    return data.problems.map((p) => ({
      id: p.id,
      title: p.title,
      sources: p.sections.sources
        .filter((s, i, all) => firstAt.get(s.url) === p.id && all.findIndex((x) => x.url === s.url) === i)
        .map((s) => ({ ...s, alsoIn: citedBy.get(s.url).filter((t) => t !== (p.short || p.title)) })),
    })).filter((g) => g.sources.length);
  }

  // ---------- problem page ----------

  function timeline(problem) {
    return problem.sections.approaches.slice().sort((a, b) => a.year - b.year);
  }

  function relatedOf(data, problem) {
    return problem.related.map((id) => data.problems.find((p) => p.id === id)).filter(Boolean)
      .map((p) => ({ id: p.id, title: p.short || p.title }));
  }

  function prerequisitesOf(data, state, problem) {
    return problem.prerequisites.map((id) => data.topics.find((t) => t.id === id)).filter(Boolean)
      .map((t) => ({ id: t.id, name: t.name, done: state.topics[t.id] === true }));
  }

  // ---------- Markdown (notes and notebook) ----------

  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // A small Markdown subset. Escapes everything first, so the result is safe to
  // insert; $math$ is left as text for KaTeX to find.
  function markdown(src) {
    const lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let list = null;
    let para = [];
    const inline = (t) => esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noreferrer">$1</a>');
    const flush = () => {
      if (para.length) { out.push(`<p>${para.map(inline).join('<br>')}</p>`); para = []; }
      if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.tag}>`); list = null; }
    };
    for (const line of lines) {
      let m;
      if (!line.trim()) { flush(); continue; }
      if ((m = line.match(/^(#{1,3})\s+(.*)$/))) { flush(); out.push(`<h${m[1].length + 3}>${inline(m[2])}</h${m[1].length + 3}>`); continue; }
      if ((m = line.match(/^\s*[-*]\s+(.*)$/)) || (m = line.match(/^\s*\d+\.\s+(.*)$/))) {
        const tag = /^\s*\d/.test(line) ? 'ol' : 'ul';
        if (para.length) { out.push(`<p>${para.map(inline).join('<br>')}</p>`); para = []; }
        if (!list || list.tag !== tag) { if (list) flush(); list = { tag, items: [] }; }
        list.items.push(m[1]);
        continue;
      }
      if (list) flush();
      para.push(line);
    }
    flush();
    return out.join('\n');
  }

  function shortDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  globalThis.workspaceModel = {
    DEPTHS, SECTION_ORDER, DEPTH_SECTIONS, STATUS_TEXT, OVERDUE_DAYS,
    emptyState, normalizeState, problemState, exportState, importState,
    openQuestions, menuModel, resolveKey, checkedHere, trustView,
    overviewRows, filterRows, sortRows,
    closureOf, dependentsOf, rankTopics, mapLayout,
    todayModel, lastStudied, sourcesModel, timeline, relatedOf, prerequisitesOf,
    markdown, esc, shortDate,
  };
})();
