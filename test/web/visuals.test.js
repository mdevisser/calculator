import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

await import('../../web/workspace-data.js');
await import('../../web/visuals.js');
const { WORKSPACE: DATA, VISUALS } = globalThis;
const src = await readFile(new URL('../../web/visuals.js', import.meta.url), 'utf8');

// The source text of one visual's entry, to check what it promises the reader.
function body(id) {
  const key = /^[a-z]+$/.test(id) ? `V.${id} = {` : `V['${id}'] = {`;
  const start = src.indexOf(key);
  assert.ok(start >= 0, `no visual registered for ${id}`);
  const next = src.indexOf('\n  V', start + key.length);
  return src.slice(start, next < 0 ? undefined : next);
}

test('every problem names a visual that exists, and each has a title and mount', () => {
  for (const p of DATA.problems) {
    assert.ok(p.visual, p.id);
    assert.ok(VISUALS[p.visual], `${p.id} → ${p.visual}`);
    assert.equal(typeof VISUALS[p.visual].mount, 'function');
    assert.ok(VISUALS[p.visual].title);
  }
});

test('pictures that round say so; exact ones say they are exact', () => {
  for (const id of ['navier-stokes', 'riemann']) assert.match(body(id), /[Rr]ounded math, fine for seeing, not proof/, id);
  for (const id of ['yang-mills', 'hodge', 'poincare']) assert.match(body(id), /not a calculation/, id);
  for (const id of ['bsd', 'matrix-multiplication', 'p-vs-np']) assert.match(body(id), /class="exact"/, id);
});

test('no picture gives a verdict on an open problem or an unverified claim', () => {
  for (const id of ['riemann', 'p-vs-np', 'navier-stokes', 'yang-mills', 'hodge', 'bsd', 'poincare', 'matrix-multiplication']) {
    assert.doesNotMatch(body(id), /✅|CONFIRMED|REFUTED|\bproves?\b|\bsolved\b/i, id);
  }
  assert.match(body('navier-stokes'), /not OpenAI's construction and not a check of any claim/);
});

test('the exact pictures do exact arithmetic', () => {
  assert.match(body('bsd'), /F\(3n\)/);
  assert.match(body('matrix-multiplication'), /map\(BigInt\)/);
  assert.match(body('jacobian'), /jacobianCheck\.imageOf/);
  assert.match(body('euler'), /checkPowerSum/);
  assert.match(body('sendov'), /sendov\.flatSpots/);
});

test('the matrix picture makes no claim about the exponent beyond Strassen', () => {
  assert.doesNotMatch(body('matrix-multiplication'), /2\.37|9\/4|n\^/);
});

test('the cryptography pictures are exact and break nothing', () => {
  for (const id of ['factoring', 'lattices']) {
    assert.match(body(id), /class="exact"/, id);
    assert.doesNotMatch(body(id), /✅|CONFIRMED|\b(cracked|broken)\b/i, id);
  }
  assert.match(body('factoring'), /modpow\(m, e, n\)/);
  assert.match(body('factoring'), /does|617 digits/);
  assert.match(body('lattices'), /same grid of points/);
});
