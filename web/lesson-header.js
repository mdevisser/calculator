// Fills a lesson page's summary box (#trust), contents (#toc) and back/next nav
// from lessonHeaderModel. All DOM
// access happens inside renderLessonHeader, so Node can import this file.
// Load order on a lesson page: ../results.js, ../lessons.js, ../lesson-model.js,
// then this file.

globalThis.renderLessonHeader = function renderLessonHeader(slug) {
  const m = globalThis.lessonHeaderModel(globalThis.LESSONS, globalThis.RESULTS, slug);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  // The summary box: the claim (static, in the page), then how sure anyone is,
  // who and when, and the main source, so the verdict is readable before the
  // long scroll.
  const trust = document.getElementById('trust');
  const row = el('div', 'glance-trust');
  const chip = el('a', 'label-chip', m.labelText);
  chip.href = `../labels.html#${m.labelId}`;
  if (m.labelId === 'unverified') chip.classList.add('unverified');
  row.appendChild(chip);
  if (!m.confirmed) {
    row.appendChild(el('span', 'unconfirmed', 'not yet confirmed against primary sources'));
  }
  if (m.checkedHere) {
    const badge = el('a', 'checked-here', '✓ Checked here');
    badge.href = `../checks.html#${globalThis.fixtureAnchor(m.checkedHere.fixture)}`;
    badge.title = `This repo's own exact check of ${m.checkedHere.fixture} returns ${m.checkedHere.verdict}`;
    row.appendChild(badge);
  }
  trust.appendChild(row);
  trust.appendChild(el('p', 'byline', m.byline));
  if (m.mainSource) {
    const src = el('p', 'glance-source', 'Main source: ');
    const a = el('a', null, m.mainSource.title);
    a.href = m.mainSource.url;
    a.rel = 'noreferrer';
    src.appendChild(a);
    src.appendChild(document.createTextNode(' · '));
    const all = el('a', null, `all ${m.sources.length} sources`);
    all.href = '#sources';
    src.appendChild(all);
    trust.appendChild(src);
  }

  // Contents: one link per section heading below the summary box.
  const toc = document.getElementById('toc');
  if (toc) {
    toc.appendChild(el('p', 'toc-title', 'On this page'));
    const list = el('ol');
    for (const h of document.querySelectorAll('main section[id]:not(#trust) > h2')) {
      const li = el('li');
      const a = el('a', null, h.textContent);
      a.href = `#${h.parentElement.id}`;
      li.appendChild(a);
      list.appendChild(li);
    }
    toc.appendChild(list);
  }

  for (const nav of document.querySelectorAll('#lesson-nav, .lesson-nav')) {
    const back = el('span');
    if (m.prev) {
      const a = el('a', null, `← ${m.prev.title}`);
      a.href = m.prev.href;
      back.appendChild(a);
    }
    const home = el('a', null, 'home');
    home.href = '../index.html';
    const next = el('span');
    if (m.next) {
      const a = el('a', null, `${m.next.title} →`);
      a.href = m.next.href;
      next.appendChild(a);
    }
    nav.append(back, home, next);
  }
};
