// One interactive visual per problem, registered by problem id. The page calls
// VISUALS[id].mount(el) the first time that problem opens. Problems without an
// entry simply have no visual.
//
// Exact pictures (Euler, Jacobian, Birch–Swinnerton-Dyer, Strassen, the prime count)
// use BigInt or whole numbers. Pictures that round say "rounded math, fine for
// seeing, not proof" and never give a verdict.
// Needs: workspace-data.js (VISUAL_HTML), lessons/euler-check.js,
// lessons/jacobian-check.js, lessons/sendov-picture.js.

(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const reduceMotion = () => globalThis.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ROUNDED = '<p class="round">Rounded math, fine for seeing, not proof.</p>';
  const q = (el, sel) => el.querySelector(sel);

  // Exact fractions {n, d}, BigInt, lowest terms, d > 0.
  const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
  const F = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } if (n === 0n) return { n: 0n, d: 1n }; const g = gcd(n, d); return { n: n / g, d: d / g }; };
  const fs = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
  const fm = (a, b) => F(a.n * b.n, a.d * b.d);
  const fq = (a, b) => F(a.n * b.d, a.d * b.n);
  const same = (a, b) => a.n === b.n && a.d === b.d;
  const fnum = (f) => Number(f.n) / Number(f.d);
  const shortDigits = (s) => (s.length > 34 ? `${s.slice(0, 14)}…${s.slice(-6)} (${s.length} digits)` : s);
  const fshow = (f) => {
    const s = (f.n < 0n ? '−' : '') + shortDigits((f.n < 0n ? -f.n : f.n).toString());
    return f.d === 1n ? s : `${s} / ${shortDigits(f.d.toString())}`;
  };

  const V = {};

  // ---------------- Riemann: the prime staircase ----------------
  V.riemann = {
    title: 'The prime staircase',
    mount(el) {
      el.innerHTML = `<p class="q">The dark steps count the primes: each prime (2, 3, 5, 7, 11, …) adds one step. The orange curve is a smooth estimate of that count (the logarithmic integral). The hypothesis is about how far the steps can ever stray from a curve like this.</p>
        <svg viewBox="0 0 720 320" role="img" aria-label="Prime counting staircase against its smooth estimate"></svg>
        <div class="ctrls"><label for="rh-x">Count primes up to</label><input type="range" id="rh-x" min="1.3" max="4" step="0.01" value="2"><b class="rh-xv"></b></div>
        <p class="out rh-out"></p>
        <p class="round">The prime count is exact. The orange curve is rounded math, fine for seeing, not proof.</p>`;
      const MAX = 10000;
      const sieve = new Uint8Array(MAX + 1).fill(1);
      sieve[0] = sieve[1] = 0;
      for (let i = 2; i * i <= MAX; i++) if (sieve[i]) for (let j = i * i; j <= MAX; j += i) sieve[j] = 0;
      const primes = [];
      for (let i = 2; i <= MAX; i++) if (sieve[i]) primes.push(i);
      const li = [];
      { let acc = 1.04516, t = 2; const h = 0.25; li[2] = acc;
        for (let x = 2; x < MAX; x++) { for (let k = 0; k < 4; k++) { acc += h * (1 / Math.log(t) + 1 / Math.log(t + h)) / 2; t += h; } li[x + 1] = acc; } }
      const liAt = (x) => { const i = Math.floor(x); return x < 2 ? 0 : li[i] + (li[Math.min(i + 1, MAX)] - li[i]) * (x - i); };
      const svg = q(el, 'svg'), slider = q(el, 'input');
      function draw() {
        const X = Math.round(10 ** Number(slider.value)), W = 720, H = 320, L = 56, R = 20, T = 16, B = 36;
        const count = primes.filter((p) => p <= X).length;
        const ymax = Math.max(liAt(X), count) * 1.08;
        const sx = (x) => L + (x - 2) / (X - 2) * (W - L - R), sy = (y) => H - B - y / ymax * (H - T - B);
        let st = `M${sx(2)} ${sy(0)}`, c = 0;
        for (const p of primes) { if (p > X) break; st += `H${sx(p)}V${sy(++c)}`; }
        st += `H${sx(X)}`;
        let cv = '';
        for (let i = 0; i <= 200; i++) { const x = 2 + (X - 2) * i / 200; cv += `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(liAt(x)).toFixed(1)}`; }
        let ticks = '';
        for (let i = 0; i <= 4; i++) { const v = Math.round(ymax * i / 4); ticks += `<line x1="${L}" x2="${W - R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text x="${L - 8}" y="${sy(v) + 4}" text-anchor="end" class="m">${v}</text>`; }
        svg.innerHTML = `${ticks}<path d="${cv}" fill="none" stroke="var(--acc2)" stroke-width="3"/><path d="${st}" fill="none" stroke="var(--ink)" stroke-width="${X > 2000 ? 1.2 : 2}"/>
          <text x="${L}" y="${H - 10}" class="m">2</text><text x="${W - R}" y="${H - 10}" text-anchor="end" class="m">${X.toLocaleString('en-US')}</text>
          <text x="${sx(X * 0.62)}" y="${sy(liAt(X * 0.62)) - 14}" text-anchor="middle" class="lbl2">smooth estimate</text>`;
        q(el, '.rh-xv').textContent = X.toLocaleString('en-US');
        q(el, '.rh-out').innerHTML = `<b>Primes up to ${X.toLocaleString('en-US')}:</b> ${count} (exact)<br><b>Smooth estimate:</b> about ${liAt(X).toFixed(1)}<br><b>Gap:</b> about ${(liAt(X) - count).toFixed(1)}`;
      }
      slider.addEventListener('input', draw);
      draw();
    },
  };

  // ---------------- P vs NP: checking versus finding ----------------
  V['p-vs-np'] = {
    title: 'Checking is easy. Finding is hard.',
    mount(el) {
      const NUMS = [267, 493, 869, 961, 1000, 1153, 1246, 1598, 1766, 1922];
      const TARGET = 267 + 869 + 1153 + 1598 + 1922;
      el.innerHTML = `<p class="q">Pick some of these numbers so they add up to exactly <b>${TARGET.toLocaleString('en-US')}</b>. If someone hands you an answer, checking it is one addition. Finding one yourself may mean trying combination after combination.</p>
        <div class="chips">${NUMS.map((n, i) => `<button type="button" aria-pressed="false" data-i="${i}">${n}</button>`).join('')}</div>
        <p class="out pn-out"></p>
        <div class="ctrls"><button type="button" class="btn pn-search">Let the computer search</button><button type="button" class="btn ghost pn-clear">Clear</button></div>
        <p class="out pn-s"></p>
        <p class="exact">Whole-number arithmetic, exact.</p>`;
      const picked = new Set();
      const chips = [...el.querySelectorAll('.chips button')];
      const show = () => {
        const s = [...picked].reduce((a, i) => a + NUMS[i], 0);
        q(el, '.pn-out').innerHTML = picked.size
          ? `<b>Your pick adds to</b> ${s.toLocaleString('en-US')} ${s === TARGET ? '<b class="yes">✓ that works. Checking it took one addition.</b>' : s > TARGET ? '(too big)' : '(keep going)'}`
          : 'Tap numbers to pick them.';
      };
      const setPicked = (mask) => { picked.clear(); chips.forEach((b, i) => { const on = !!(mask >> i & 1); if (on) picked.add(i); b.setAttribute('aria-pressed', on); }); };
      q(el, '.chips').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        const i = Number(b.dataset.i);
        if (picked.has(i)) picked.delete(i); else picked.add(i);
        b.setAttribute('aria-pressed', picked.has(i));
        show();
      });
      q(el, '.pn-search').addEventListener('click', () => {
        let tries = 0, found = 0;
        for (let m = 1; m < 1 << NUMS.length; m++) {
          tries++;
          let s = 0;
          for (let i = 0; i < NUMS.length; i++) if (m >> i & 1) s += NUMS[i];
          if (s === TARGET) { found = m; break; }
        }
        setPicked(found);
        show();
        q(el, '.pn-s').innerHTML = `<b>The computer tried ${tries.toLocaleString('en-US')} combinations</b> out of ${(2 ** NUMS.length).toLocaleString('en-US')} possible. With 10 numbers that's instant. With 60 numbers there are about 1,150,000,000,000,000,000 combinations, while checking an answer still takes one addition.`;
      });
      q(el, '.pn-clear').addEventListener('click', () => { setPicked(0); q(el, '.pn-s').textContent = ''; show(); });
      show();
    },
  };

  // ---------------- Navier–Stokes: a spreading swirl ----------------
  V['navier-stokes'] = {
    title: 'A swirl spreading out',
    mount(el) {
      el.innerHTML = `<p class="q">Each speck is a bit of fluid carried around a single swirl. Friction inside the fluid (viscosity) spreads the swirl out and slows it down. This picture is flat (2-D) flow. The prize question is about 3-D flow, where a swirl can also be stretched.</p>
        <canvas aria-label="Specks circling a spreading swirl"></canvas>
        <div class="ctrls"><label for="ns-v">Viscosity</label><input type="range" id="ns-v" min="0.2" max="3" step="0.1" value="1"><button type="button" class="btn ns-r">Start over</button><span class="out ns-out"></span></div>
        <p class="round">A 2-D swirl (the Lamb–Oseen vortex), not OpenAI's construction and not a check of any claim. Rounded math, fine for seeing, not proof.</p>`;
      const cv = q(el, 'canvas'), ctx = cv.getContext('2d'), slider = q(el, 'input');
      let pts = [], t = 1, running = false;
      const reset = () => { t = 1; pts = []; for (let i = 0; i < 700; i++) pts.push({ r: Math.sqrt(Math.random()) * 1.9, a: Math.random() * 6.283 }); };
      const vel = (r, nu) => { const rc2 = 4 * nu * t * 0.02; return r < 1e-6 ? 0 : (1 - Math.exp(-r * r / rc2)) / r; };
      function frame() {
        const nu = Number(slider.value), W = cv.clientWidth, H = cv.clientHeight, dpr = devicePixelRatio || 1;
        if (!W) return;
        if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = getComputedStyle(cv).backgroundColor;
        ctx.fillRect(0, 0, W, H);
        const S = Math.min(W, H) / 4.2, cx = W / 2, cy = H / 2;
        let vmax = 0;
        for (let r = 0.01; r < 2; r += 0.01) vmax = Math.max(vmax, vel(r, nu));
        for (const p of pts) {
          const v = vel(p.r, nu);
          p.a += v / p.r * 0.012;
          ctx.fillStyle = `hsl(${230 - 200 * Math.min(1, v / vmax)} 75% 50%)`;
          ctx.beginPath(); ctx.arc(cx + Math.cos(p.a) * p.r * S, cy + Math.sin(p.a) * p.r * S, 2.2, 0, 6.283); ctx.fill();
        }
        t += nu * 0.6;
        q(el, '.ns-out').textContent = `Top speed now: ${vmax.toFixed(2)}`;
      }
      const loop = () => { if (!running) return; if (!el.isConnected || el.closest('[hidden]')) { running = false; return; } frame(); requestAnimationFrame(loop); };
      const start = () => { if (reduceMotion()) { frame(); return; } if (!running) { running = true; loop(); } };
      reset();
      q(el, '.ns-r').addEventListener('click', () => { reset(); start(); });
      slider.addEventListener('input', () => { if (reduceMotion()) frame(); });
      el.addEventListener('visual:show', start);
      start();
    },
  };

  // ---------------- Yang–Mills: what a gap means ----------------
  V['yang-mills'] = {
    title: 'What a "gap" means',
    mount(el) {
      el.innerHTML = `<p class="q">Picture every energy a field can carry, lowest at the bottom. For light, energies go all the way down to zero: you can always make a weaker ripple. Experiments and computer simulations suggest the quantum Yang–Mills equations have a floor instead: a gap between zero and the lightest thing they describe. The prize is for proving that gap exists.</p>
        <svg viewBox="0 0 720 300" role="img" aria-label="Energy ladders with and without a gap">
          <defs><linearGradient id="ym-cont" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="var(--acc)" stop-opacity=".85"/><stop offset="1" stop-color="var(--acc)" stop-opacity=".15"/></linearGradient></defs>
          <line x1="70" y1="250" x2="660" y2="250" stroke="var(--ink)" stroke-width="2"/>
          <text x="62" y="254" text-anchor="end" class="m">0</text><text x="62" y="40" text-anchor="end" class="m">energy</text>
          <line x1="70" y1="250" x2="70" y2="30" stroke="var(--mute)"/>
          <rect x="120" y="40" width="190" height="210" fill="url(#ym-cont)"/>
          <text x="215" y="282" text-anchor="middle">Light: no gap</text><text x="215" y="28" text-anchor="middle" class="m">every energy down to zero</text>
          <rect x="430" y="170" width="190" height="80" fill="var(--ub)" stroke="var(--u)" stroke-dasharray="5 4"/>
          <text x="525" y="214" text-anchor="middle">the gap</text>
          <g stroke="var(--acc)" stroke-width="3"><line x1="440" y1="170" x2="610" y2="170"/><line x1="440" y1="130" x2="610" y2="130"/><line x1="440" y1="104" x2="610" y2="104"/><line x1="440" y1="86" x2="610" y2="86"/><line x1="440" y1="72" x2="610" y2="72"/></g>
          <text x="525" y="160" text-anchor="middle" class="m">lightest</text>
          <text x="525" y="282" text-anchor="middle">Yang–Mills: a gap (to be proved)</text><text x="525" y="56" text-anchor="middle" class="m">energies start above a floor</text>
        </svg>
        <p class="round">A drawing to show the idea, not a calculation.</p>`;
    },
  };

  // ---------------- Hodge: two descriptions ----------------
  V.hodge = {
    title: "Two ways to describe a shape's holes",
    mount(el) {
      el.innerHTML = `<p class="q">A shape cut out by polynomial equations can be described two ways: with algebra, through further equations, or through its topology, its holes and how it's put together. The conjecture asks how much of the second can be captured by the first.</p>
        <svg viewBox="0 0 720 260" role="img" aria-label="Diagram of the two descriptions and the question between them">
          <defs><marker id="hg-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--u)"/></marker></defs>
          <rect x="20" y="40" width="250" height="160" rx="10" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/>
          <text x="145" y="72" text-anchor="middle" class="b">Algebra</text><text x="145" y="94" text-anchor="middle" class="m">pieces cut out by equations</text>
          <ellipse cx="145" cy="148" rx="70" ry="28" fill="none" stroke="var(--acc)" stroke-width="3"/><ellipse cx="145" cy="144" rx="26" ry="8" fill="none" stroke="var(--acc)" stroke-width="3"/>
          <rect x="450" y="40" width="250" height="160" rx="10" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/>
          <text x="575" y="72" text-anchor="middle" class="b">Topology</text><text x="575" y="94" text-anchor="middle" class="m">holes and how it fits together</text>
          <ellipse cx="575" cy="148" rx="70" ry="28" fill="none" stroke="var(--k)" stroke-width="3" stroke-dasharray="7 5"/><ellipse cx="575" cy="144" rx="26" ry="8" fill="none" stroke="var(--k)" stroke-width="3" stroke-dasharray="7 5"/>
          <path d="M442 120 H278" stroke="var(--u)" stroke-width="2.5" stroke-dasharray="8 6" marker-end="url(#hg-ar)"/>
          <text x="360" y="108" text-anchor="middle" class="b warn">how much?</text>
          <text x="360" y="240" text-anchor="middle" class="m">Known when the shape has fewer than four dimensions; unknown in four.</text>
        </svg>
        <p class="round">A drawing to show the idea, not a calculation.</p>`;
    },
  };

  // ---------------- Birch–Swinnerton-Dyer: adding points ----------------
  V.bsd = {
    title: 'Adding points on a curve',
    mount(el) {
      el.innerHTML = `<p class="q">The curve is y² = x³ − 2. The point P = (3, 5) is on it: 5² = 25 and 3³ − 2 = 25. A line through two points on the curve (or the tangent at one) meets it at a third, which gives a new point with fraction coordinates. Starting from P alone you get more and more.</p>
        <svg viewBox="0 0 720 340" role="img" aria-label="The curve y squared equals x cubed minus 2, with multiples of P"></svg>
        <div class="ctrls"><button type="button" class="btn bsd-add">Add P again</button><button type="button" class="btn ghost bsd-reset">Start over</button></div>
        <p class="out bsd-out"></p>
        <p class="exact">The coordinates are exact fractions, computed with whole-number arithmetic. Only the plot is rounded.</p>`;
      const P0 = { x: F(3n), y: F(5n) };
      const add = (p, r) => {
        let lam;
        if (same(p.x, r.x)) { if (!same(p.y, r.y) || p.y.n === 0n) return null; lam = fq(fm(F(3n), fm(p.x, p.x)), fm(F(2n), p.y)); }
        else lam = fq(fs(r.y, p.y), fs(r.x, p.x));
        const x = fs(fs(fm(lam, lam), p.x), r.x);
        return { x, y: fs(fm(lam, fs(p.x, x)), p.y) };
      };
      const onCurve = (p) => same(fm(p.y, p.y), fs(fm(fm(p.x, p.x), p.x), F(2n)));
      let mult = [P0];
      const svg = q(el, 'svg');
      function draw() {
        const W = 720, H = 340, x0 = 1.1, x1 = 6.6, ym = 16;
        const sx = (x) => 40 + (x - x0) / (x1 - x0) * (W - 60), sy = (y) => H / 2 - y / ym * (H / 2 - 20);
        let up = '', dn = '';
        for (let i = 0; i <= 300; i++) {
          const x = Math.cbrt(2) + (x1 - Math.cbrt(2)) * (i / 300) ** 1.6, y = Math.sqrt(Math.max(0, x ** 3 - 2));
          if (y > ym) break;
          up += `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
          dn += `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(-y).toFixed(1)}`;
        }
        let s = `<line x1="20" x2="${W - 10}" y1="${sy(0)}" y2="${sy(0)}" stroke="var(--line)"/><path d="${up}" fill="none" stroke="var(--acc)" stroke-width="3"/><path d="${dn}" fill="none" stroke="var(--acc)" stroke-width="3"/>`;
        const n = mult.length;
        mult.forEach((p, i) => {
          const x = fnum(p.x), y = fnum(p.y);
          if (x > x1 || Math.abs(y) > ym) return;
          s += `<circle cx="${sx(x)}" cy="${sy(y)}" r="${i === n - 1 ? 8 : 6}" fill="${i === n - 1 ? 'var(--acc2)' : 'var(--ink)'}"/><text x="${sx(x) + 12}" y="${sy(y) + (y > 0 ? -8 : 18)}" class="b">${i + 1}P</text>`;
        });
        svg.innerHTML = s;
        q(el, '.bsd-out').innerHTML = mult.map((p, i) => `<b>${i + 1}P</b> = ( ${fshow(p.x)} , ${fshow(p.y)} ) ${onCurve(p) ? '<span class="yes">✓ on the curve</span>' : '<span class="no">✗ not on the curve</span>'}${(fnum(p.x) > x1 || Math.abs(fnum(p.y)) > ym) ? ' <span class="m">(off the picture)</span>' : ''}`).join('<br>');
      }
      q(el, '.bsd-add').addEventListener('click', () => { if (mult.length < 8) { const r = add(mult[mult.length - 1], P0); if (r) mult.push(r); } draw(); });
      q(el, '.bsd-reset').addEventListener('click', () => { mult = [P0]; draw(); });
      draw();
    },
  };

  // ---------------- Poincaré: can every loop shrink? ----------------
  V.poincare = {
    title: 'Can every loop shrink?',
    mount(el) {
      el.innerHTML = `<p class="q">Put a rubber band on a ball and you can always slide it off the top: it shrinks to a point. On a doughnut, a band around the tube gets stuck. Poincaré asked whether, one dimension up, "every loop can shrink" is enough to know a shape is a sphere.</p>
        <svg viewBox="0 0 720 300" role="img" aria-label="A loop shrinking on a sphere and stuck on a torus"></svg>
        <div class="ctrls"><label for="po-t">Pull the bands tight</label><input type="range" id="po-t" min="0" max="1" step="0.01" value="0"></div>
        <p class="round">A drawing to show the idea, not a calculation.</p>`;
      const svg = q(el, 'svg'), slider = q(el, 'input');
      function draw() {
        const t = Number(slider.value), cy = 150, sR = 105, sc = 180;
        const lat = Math.min(1, -0.35 + t * 1.6), ry = sR * Math.sqrt(Math.max(0, 1 - lat * lat)), ly = cy - sR * lat;
        const tx = 530, tR = 140, tr = 42, k = Math.min(t * 1.6, 1), rr = tr * 1.9 - (tr * 1.9 - tr * 1.02) * k;
        svg.innerHTML = `<defs><radialGradient id="po-g" cx=".35" cy=".3"><stop offset="0" stop-color="var(--bg)"/><stop offset="1" stop-color="var(--line)"/></radialGradient></defs>
          <circle cx="${sc}" cy="${cy}" r="${sR}" fill="url(#po-g)" stroke="var(--mute)"/>
          ${ry > 1.5 ? `<ellipse cx="${sc}" cy="${ly}" rx="${ry}" ry="${ry * 0.22}" fill="none" stroke="var(--acc2)" stroke-width="4"/>` : `<circle cx="${sc}" cy="${ly}" r="5" fill="var(--acc2)"/>`}
          <text x="${sc}" y="286" text-anchor="middle">${ry > 1.5 ? 'Ball: the band slides up…' : 'Ball: shrunk to a point ✓'}</text>
          <ellipse cx="${tx}" cy="${cy}" rx="${tR + tr}" ry="${(tR + tr) * 0.48}" fill="url(#po-g)" stroke="var(--mute)"/>
          <ellipse cx="${tx}" cy="${cy - 4}" rx="${tR - tr}" ry="${(tR - tr) * 0.36}" fill="var(--soft)" stroke="var(--mute)"/>
          <ellipse cx="${tx + tR}" cy="${cy}" rx="${rr * 0.42}" ry="${rr}" fill="none" stroke="var(--acc2)" stroke-width="4"/>
          <text x="${tx}" y="286" text-anchor="middle">${k >= 1 ? 'Doughnut: stuck around the tube ✗' : 'Doughnut: the band tightens…'}</text>`;
      }
      slider.addEventListener('input', draw);
      draw();
    },
  };

  // ---------------- Matrix multiplication: Strassen's seven ----------------
  V['matrix-multiplication'] = {
    title: 'Seven multiplications instead of eight',
    mount(el) {
      el.innerHTML = `<p class="q">Multiplying two 2×2 grids the school way takes 8 multiplications. Strassen (1969) found a way with 7. Saving multiplications like this, used over and over on big grids, is what the exponent measures. Change the numbers: both ways always agree.</p>
        <div class="mm">
          <div><h4>Your two grids</h4><div class="mx mm-a"></div><div class="mx mm-b" style="margin-top:8px"></div></div>
          <div><h4>School way: 8 multiplications</h4><ol class="prods mm-8"></ol></div>
          <div><h4>Strassen: 7 multiplications</h4><ol class="prods mm-7"></ol></div>
        </div>
        <p class="out mm-out" aria-live="polite"></p>
        <p class="exact">Exact whole-number arithmetic (BigInt).</p>`;
      const A = ['3', '1', '4', '1'], B = ['5', '9', '2', '6'];
      const names = ['11', '12', '21', '22'];
      const inputs = (cls, arr, letter) => {
        const box = q(el, cls);
        box.innerHTML = arr.map((v, i) => `<input inputmode="numeric" aria-label="${letter}${names[i]}" value="${v}" data-i="${i}">`).join('');
        box.addEventListener('input', (e) => { const v = e.target.value.trim().replace('−', '-'); arr[Number(e.target.dataset.i)] = /^-?\d{1,15}$/.test(v) ? v : null; draw(); });
      };
      function draw() {
        if ([...A, ...B].some((v) => v === null)) { q(el, '.mm-out').innerHTML = '<span class="no">Type whole numbers only.</span>'; return; }
        const [a11, a12, a21, a22] = A.map(BigInt), [b11, b12, b21, b22] = B.map(BigInt);
        const p8 = [['a11·b11', a11 * b11], ['a12·b21', a12 * b21], ['a11·b12', a11 * b12], ['a12·b22', a12 * b22], ['a21·b11', a21 * b11], ['a22·b21', a22 * b21], ['a21·b12', a21 * b12], ['a22·b22', a22 * b22]];
        const M = [(a11 + a22) * (b11 + b22), (a21 + a22) * b11, a11 * (b12 - b22), a22 * (b21 - b11), (a11 + a12) * b22, (a21 - a11) * (b11 + b12), (a12 - a22) * (b21 + b22)];
        const L7 = ['(a11+a22)(b11+b22)', '(a21+a22)·b11', 'a11·(b12−b22)', 'a22·(b21−b11)', '(a11+a12)·b22', '(a21−a11)(b11+b12)', '(a12−a22)(b21+b22)'];
        const C8 = [p8[0][1] + p8[1][1], p8[2][1] + p8[3][1], p8[4][1] + p8[5][1], p8[6][1] + p8[7][1]];
        const C7 = [M[0] + M[3] - M[4] + M[6], M[2] + M[4], M[1] + M[3], M[0] - M[1] + M[2] + M[5]];
        q(el, '.mm-8').innerHTML = p8.map((p) => `<li>${p[0]} <span>= ${p[1]}</span></li>`).join('');
        q(el, '.mm-7').innerHTML = M.map((m, i) => `<li>M${i + 1} = ${L7[i]} <span>= ${m}</span></li>`).join('');
        const ok = C8.every((c, i) => c === C7[i]);
        q(el, '.mm-out').innerHTML = `<b>School way:</b> [${C8[0]}, ${C8[1]}; ${C8[2]}, ${C8[3]}]<br><b>Strassen:</b> [${C7[0]}, ${C7[1]}; ${C7[2]}, ${C7[3]}] ${ok ? '<b class="yes">✓ identical, with one multiplication fewer</b>' : '<b class="no">✗ they differ</b>'}`;
      }
      inputs('.mm-a', A, 'a');
      inputs('.mm-b', B, 'b');
      draw();
    },
  };

  // ---------------- Jacobian: the lesson's exact checker ----------------
  V.jacobian = {
    title: 'Check it yourself',
    mount(el) {
      el.innerHTML = globalThis.VISUAL_HTML.jacobian;
      const $ = (id) => el.querySelector(`#${id}`);
      const inputs = [$('jx'), $('jy'), $('jz')];
      function update() {
        const out = $('jc-out');
        out.textContent = '';
        const line = (text, cls) => { const d = document.createElement('div'); if (cls) d.className = cls; d.textContent = text; out.appendChild(d); };
        const r = globalThis.jacobianCheck.imageOf(inputs.map((i) => i.value));
        if (!r.ok) { line(r.message, 'verdict-input'); return; }
        line(`lands at (${r.image.join(', ')})`);
        line(`stretch factor here: ${r.stretch}`);
      }
      for (const { name, point } of globalThis.jacobianCheck.POINTS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn ghost';
        b.textContent = `Point ${name}`;
        b.addEventListener('click', () => { point.forEach((v, i) => { inputs[i].value = v.replace('-', '−'); }); update(); });
        $('jc-pick').appendChild(b);
      }
      $('jc').addEventListener('input', update);
      $('jc').addEventListener('submit', (e) => e.preventDefault());
      update();
    },
  };

  // ---------------- Euler: the lesson's exact calculator ----------------
  V.euler = {
    title: 'Check it yourself',
    mount(el) {
      el.innerHTML = globalThis.VISUAL_HTML.euler;
      const $ = (id) => el.querySelector(`#${id}`);
      const fmt = (n) => n.toLocaleString('en-US');
      function update() {
        const out = $('calc-out');
        out.textContent = '';
        const line = (text, cls) => { const d = document.createElement('div'); if (cls) d.className = cls; d.textContent = text; out.appendChild(d); };
        const r = globalThis.checkPowerSum($('k').value, globalThis.splitTerms($('terms').value), $('rhs').value);
        if (!r.ok) { line(r.message, 'verdict-input'); return; }
        line(`left side:  ${fmt(r.lhs)}`);
        line(`right side: ${fmt(r.rhs)}`);
        line(`difference: ${fmt(r.lhs > r.rhs ? r.lhs - r.rhs : r.rhs - r.lhs)}`);
        // The model decides; the page only displays. Equality alone isn't a counterexample.
        line(r.equal ? '✅ They match exactly.' : '❌ They don’t match.', r.equal ? 'verdict-yes' : 'verdict-no');
        line(r.why);
      }
      $('calc').addEventListener('input', update);
      $('calc').addEventListener('submit', (e) => e.preventDefault());
      update();
    },
  };

  // ---------------- Sendov: the lesson's drag-the-dots picture ----------------
  V.sendov = {
    title: 'See it for yourself',
    mount(el) {
      el.innerHTML = globalThis.VISUAL_HTML.sendov;
      const sendov = globalThis.sendov;
      // Math y points up; SVG y points down, so y is flipped on screen.
      const START = [[0.6, 0.5], [-0.7, 0.3], [0.1, -0.8], [0.5, -0.2]];
      let roots = START.map((r) => r.slice());
      const svg = el.querySelector('#sv');
      const shape = (tag, attrs, cls) => {
        const n = document.createElementNS(NS, tag);
        for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
        if (cls) n.setAttribute('class', cls);
        return n;
      };
      svg.appendChild(shape('circle', { cx: 0, cy: 0, r: 1 }, 'sv-disk'));
      const layer = shape('g', {});
      svg.appendChild(layer);
      const readout = el.querySelector('#sv-readout');
      const dots = roots.map((_, i) => {
        const d = shape('circle', { r: 0.075, tabindex: 0 }, 'sv-root');
        d.setAttribute('aria-label', `Root ${i + 1}. Use arrow keys to move.`);
        d.addEventListener('keydown', (e) => {
          const step = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] }[e.key];
          if (!step) return;
          e.preventDefault();
          roots[i] = sendov.clampToDisk([roots[i][0] + step[0], roots[i][1] + step[1]]);
          draw();
        });
        svg.appendChild(d);
        return d;
      });
      function draw() {
        const spots = sendov.flatSpots(roots);
        layer.replaceChildren();
        const lines = [];
        roots.forEach((r, i) => {
          let best = null, bestD = Infinity;
          for (const s of spots) { const d = Math.hypot(r[0] - s[0], r[1] - s[1]); if (d < bestD) { bestD = d; best = s; } }
          if (best) layer.appendChild(shape('line', { x1: r[0], y1: -r[1], x2: best[0], y2: -best[1] }, bestD <= 1 + 1e-9 ? 'sv-line' : 'sv-line far'));
          lines.push(Number.isFinite(bestD) ? bestD : null);
          dots[i].setAttribute('cx', r[0]);
          dots[i].setAttribute('cy', -r[1]);
        });
        for (const s of spots) layer.appendChild(shape('rect', { x: s[0] - 0.045, y: -s[1] - 0.045, width: 0.09, height: 0.09 }, 'sv-spot'));
        readout.replaceChildren();
        lines.forEach((d, i) => {
          const li = document.createElement('li');
          li.textContent = d === null ? `Root ${i + 1}: no flat spot found` : `Root ${i + 1}: nearest flat spot ${d.toFixed(2)} away${d <= 1 + 1e-9 ? ', within 1' : ''}`;
          readout.appendChild(li);
        });
      }
      let dragging = -1;
      const toMath = (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, -p.y]; };
      svg.addEventListener('pointerdown', (e) => {
        const z = toMath(e);
        let best = -1, bestD = 0.2;
        roots.forEach((r, i) => { const d = Math.hypot(r[0] - z[0], r[1] - z[1]); if (d < bestD) { bestD = d; best = i; } });
        if (best < 0) return;
        dragging = best;
        svg.setPointerCapture(e.pointerId);
        dots[best].focus();
      });
      svg.addEventListener('pointermove', (e) => { if (dragging < 0) return; roots[dragging] = sendov.clampToDisk(toMath(e)); draw(); });
      const stop = () => { dragging = -1; };
      svg.addEventListener('pointerup', stop);
      svg.addEventListener('pointercancel', stop);
      el.querySelector('#sv-reset').addEventListener('click', () => { roots = START.map((r) => r.slice()); draw(); });
      draw();
    },
  };

  // ---------------- Factoring: toy RSA, exact ----------------
  // Multiplying is one step; splitting the product back takes a search. All BigInt.
  const isqrt = (n) => { if (n < 2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x; };
  const isPrime = (n) => { if (n < 2n) return false; for (let d = 2n; d * d <= n; d++) if (n % d === 0n) return false; return true; };
  const modpow = (b, e, m) => { let r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
  const modinv = (a, m) => { let [r0, r1, s0, s1] = [m, a % m, 0n, 1n]; while (r1) { const q2 = r0 / r1; [r0, r1] = [r1, r0 - q2 * r1]; [s0, s1] = [s1, s0 - q2 * s1]; } return r0 === 1n ? ((s0 % m) + m) % m : null; };
  const big = (n) => n.toLocaleString('en-US');
  V.factoring = {
    title: 'Easy one way, hard the other',
    mount(el) {
      el.innerHTML = `<p class="q">RSA builds a lock from two secret primes. Multiplying them takes one step. Anyone who can split the product back into the two primes can make the key and read the message. Try it with small primes, then play the attacker.</p>
        <div class="ctrls"><label>Prime p <input type="text" inputmode="numeric" class="f-p" value="1009" size="10"></label><label>Prime q <input type="text" inputmode="numeric" class="f-q" value="1013" size="10"></label><label>Message (a number) <input type="text" inputmode="numeric" class="f-m" value="42" size="10"></label></div>
        <p class="out f-out" aria-live="polite"></p>
        <div class="ctrls"><button type="button" class="btn f-attack">Play the attacker: split n</button></div>
        <p class="out f-att" aria-live="polite"></p>
        <p class="q" style="margin-top:12px">The attacker here tries every divisor in turn. Each extra digit in the smaller prime makes that about ten times more work. Real attacks use a far better method (the number field sieve), but sizes still win: the public record, RSA-896 (270 digits), took about 30 GPU-years, and keys in use are RSA-2048 (617 digits).</p>
        <p class="exact">Exact whole-number arithmetic (BigInt). Primes are limited to 9 digits so the attacker finishes.</p>`;
      const get = (cls) => q(el, cls).value.trim().replace(/[\s,]/g, '');
      let state2 = null;
      function update() {
        q(el, '.f-att').textContent = '';
        const out = q(el, '.f-out');
        const [ps, qs, ms] = [get('.f-p'), get('.f-q'), get('.f-m')];
        if (![ps, qs, ms].every((s) => /^\d{1,9}$/.test(s))) { out.innerHTML = '<span class="no">Use whole numbers, up to 9 digits each.</span>'; state2 = null; return; }
        const [p, r, m] = [BigInt(ps), BigInt(qs), BigInt(ms)];
        if (!isPrime(p) || !isPrime(r)) { out.innerHTML = `<span class="no">${!isPrime(p) ? big(p) : big(r)} isn't prime. Try 1009, 7919 or 104729.</span>`; state2 = null; return; }
        if (p === r) { out.innerHTML = '<span class="no">Use two different primes.</span>'; state2 = null; return; }
        const n = p * r, phi = (p - 1n) * (r - 1n);
        const e = [65537n, 257n, 17n, 5n, 3n].find((x) => x < phi && modinv(x, phi) !== null);
        if (!e) { out.innerHTML = '<span class="no">Those primes are too small for a key. Try bigger ones.</span>'; state2 = null; return; }
        if (m >= n) { out.innerHTML = `<span class="no">The message must be smaller than n = ${big(n)}.</span>`; state2 = null; return; }
        const d = modinv(e, phi), c = modpow(m, e, n), back = modpow(c, d, n);
        state2 = { n, p, r };
        out.innerHTML = `<b>Public lock:</b> n = p × q = ${big(n)}, with e = ${e} <span class="m">(one multiplication)</span><br><b>Secret key:</b> d = ${big(d)} <span class="m">(needs p and q)</span><br><b>Locked message:</b> ${big(c)}<br><b>Unlocked with d:</b> ${big(back)} ${back === m ? '<span class="yes">✓ the original message</span>' : '<span class="no">✗</span>'}`;
      }
      q(el, '.f-attack').addEventListener('click', () => {
        if (!state2) return;
        const { n, p, r } = state2;
        let tries = 0n, found = null;
        const lim = isqrt(n);
        for (let dv = 2n; dv <= lim; dv++) { tries++; if (n % dv === 0n) { found = dv; break; } }
        const small = p < r ? p : r;
        q(el, '.f-att').innerHTML = found === small
          ? `<b>Split it:</b> ${big(n)} = ${big(found)} × ${big(n / found)} after <b>${big(tries)}</b> divisions <span class="m">(against 1 multiplication to build it)</span>`
          : '<span class="no">No divisor found.</span>';
      });
      el.addEventListener('input', update);
      update();
    },
  };

  // ---------------- Lattices: a short step hidden by a bad basis ----------------
  V.lattices = {
    title: 'Find the shortest step',
    mount(el) {
      el.innerHTML = `<p class="q">A lattice is every point you can reach by whole-number steps along two arrows (in real systems, hundreds). The same grid can be described by short, square arrows or by long, skewed ones. Given only the long ones, finding the shortest step means searching. Lattice encryption bets that, in hundreds of dimensions, no one can do that search fast.</p>
        <svg viewBox="0 0 720 380" role="img" aria-label="A lattice of points with two basis arrows"></svg>
        <div class="ctrls"><button type="button" class="btn ghost l-bad" aria-pressed="true">Long, skewed arrows</button><button type="button" class="btn ghost l-good" aria-pressed="false">Short, square arrows</button><button type="button" class="btn l-find">Search for the shortest step</button></div>
        <p class="out l-out" aria-live="polite"></p>
        <p class="exact">Exact whole-number arithmetic. Both pairs of arrows make exactly the same grid of points.</p>`;
      const GOOD = [[5, 1], [-2, 6]];
      const BAD = [[31, 19], [13, 9]]; // 7·g1 + 2·g2 and 3·g1 + g2: same lattice (determinant ±1 change)
      let basis = BAD, best = null;
      const svg = q(el, 'svg');
      function draw() {
        const W = 720, H = 380, S = 9, cx = W / 2, cy = H / 2;
        const X = (x) => cx + x * S, Y = (y) => cy - y * S;
        let s = `<defs><marker id="lt-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--acc)"/></marker><marker id="lt-ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--acc2)"/></marker></defs>`;
        for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) {
          const x = i * GOOD[0][0] + j * GOOD[1][0], y = i * GOOD[0][1] + j * GOOD[1][1];
          if (Math.abs(X(x) - cx) < W / 2 - 6 && Math.abs(Y(y) - cy) < H / 2 - 6) s += `<circle cx="${X(x)}" cy="${Y(y)}" r="2.6" fill="var(--mute)"/>`;
        }
        for (const v of basis) s += `<line x1="${cx}" y1="${cy}" x2="${X(v[0])}" y2="${Y(v[1])}" stroke="var(--acc)" stroke-width="3" marker-end="url(#lt-ar)"/>`;
        if (best) s += `<line x1="${cx}" y1="${cy}" x2="${X(best[0])}" y2="${Y(best[1])}" stroke="var(--acc2)" stroke-width="4" marker-end="url(#lt-ar2)"/>`;
        s += `<circle cx="${cx}" cy="${cy}" r="5" fill="var(--ink)"/>`;
        svg.innerHTML = s;
      }
      const setBasis = (b) => {
        basis = b; best = null;
        q(el, '.l-bad').setAttribute('aria-pressed', String(b === BAD));
        q(el, '.l-good').setAttribute('aria-pressed', String(b === GOOD));
        q(el, '.l-out').innerHTML = `<b>Arrows:</b> (${b[0].join(', ')}) and (${b[1].join(', ')}), squared lengths ${b[0][0] ** 2 + b[0][1] ** 2} and ${b[1][0] ** 2 + b[1][1] ** 2}`;
        draw();
      };
      q(el, '.l-bad').addEventListener('click', () => setBasis(BAD));
      q(el, '.l-good').addEventListener('click', () => setBasis(GOOD));
      q(el, '.l-find').addEventListener('click', () => {
        let tries = 0, bestLen = Infinity, bi = 0, bj = 0;
        const R = 25;
        for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) {
          if (!i && !j) continue;
          tries++;
          const x = i * basis[0][0] + j * basis[1][0], y = i * basis[0][1] + j * basis[1][1], len = x * x + y * y;
          if (len < bestLen) { bestLen = len; best = [x, y]; bi = i; bj = j; }
        }
        q(el, '.l-out').innerHTML = `<b>Shortest step found:</b> (${best.join(', ')}), squared length ${bestLen} = ${bi} × first arrow + ${bj} × second arrow<br><b>Combinations tried:</b> ${tries.toLocaleString('en-US')} in 2 dimensions. Searching like this grows explosively with dimension. Real attacks use cleverer methods, and how fast those can get is exactly what Anthropic\'s results and the review group are about.`;
        draw();
      });
      setBasis(BAD);
    },
  };

  globalThis.VISUALS = V;
})();
