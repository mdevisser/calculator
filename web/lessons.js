// The one source of truth for lesson metadata (spec §5). The home path and every
// lesson header render from this, so the two cannot disagree. A plain script that
// assigns to globalThis: the page loads it by <script src> (file:// blocks modules
// and fetch), and Node tests import it for the same side effect.
//
// `date` (YYYY, YYYY-MM or YYYY-MM-DD) orders the home page newest first;
// `startHere` puts a background lesson in its own section. `mainSource` indexes
// the source a lesson's summary box shows (default 0): one that was read.
//
// `confirmed` flips to true only after the label has been checked against primary
// sources. `checkedHere` names a fixture; the badge renders only while that
// fixture's committed verdict is CONFIRMED.

globalThis.TRUST_LABELS = {
  refereed: 'Refereed',
  'computer-checked': 'Computer-checked proof',
  'experts-say-correct': 'Experts say correct',
  unverified: 'Unverified claim',
};

const AI_DISCOVERIES = {
  title: 'List of mathematical discoveries by artificial intelligence (Wikipedia, secondary)',
  url: 'https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence',
};

globalThis.LESSONS = [
  {
    slug: 'euler',
    title: "Euler's sum of powers",
    blurb: 'Four big numbers that broke a 200-year-old guess',
    position: 1,
    kind: 'counterexample',
    available: true,
    announced: '1966',
    date: '1966', // sortable: newest-first on home
    startHere: true, // background, not an AI result: shown under "Start here"
    claimants: 'L. J. Lander and T. R. Parkin',
    label: 'refereed',
    confirmed: true,
    checkedHere: 'euler/lander-parkin-1966',
    sources: [
      {
        title: 'L. J. Lander and T. R. Parkin, Bulletin of the AMS (1966)',
        url: 'https://www.ams.org/journals/bull/1966-72-06/S0002-9904-1966-11654-3/',
      },
      {
        title: 'Noam D. Elkies, Mathematics of Computation (1988)',
        url: 'https://www.ams.org/journals/mcom/1988-51-184/S0025-5718-1988-0930224-9/',
      },
    ],
  },
  {
    slug: 'jacobian',
    title: 'The Jacobian conjecture (dimension ≥ 3)',
    blurb: 'A formula AI found that breaks a conjecture',
    position: 2,
    kind: 'counterexample',
    available: true,
    announced: '20 July 2026',
    date: '2026-07-20', // sortable: newest-first on home
    mainSource: 1, // the X post was blocked to automated fetching; the Isabelle entry was read
    claimants: 'Levent Alpöge, crediting Akhil Mathew and Claude Fable 5',
    label: 'computer-checked',
    confirmed: true, // docs/sources/jacobian.md: Isabelle (AFP) and two Lean formalizations prove det ≡ −2 and the collision
    checkedHere: 'jacobian/alpoge-2026',
    sources: [
      {
        title: 'Levent Alpöge, the announcement on X (20 July 2026)',
        url: 'https://x.com/__alpoge__/status/2079028340955197566',
      },
      {
        title: 'Freitas Ramos, Hulak and de Queiroz, Formal Verification of an Explicit Counterexample to the Jacobian Conjecture (Isabelle AFP)',
        url: 'https://isa-afp.org/entries/Jacobian_Counterexample.html',
      },
      {
        title: 'Dean Cureton, the counterexample in Lean 4 (deancureton/jacobian)',
        url: 'https://github.com/deancureton/jacobian/tree/0d4a9212d874226ad81ce5a926becddfa94e6a88',
      },
      {
        title: 'Alex Harrison, a second Lean certificate (DrAlexHarrison/jacobian-anatomy)',
        url: 'https://github.com/DrAlexHarrison/jacobian-anatomy/tree/74808fb2e1c1691b0007576ba0508e5e7cdcb1e3',
      },
      AI_DISCOVERIES,
    ],
  },
  {
    slug: 'sendov',
    title: "Sendov's conjecture",
    blurb: 'First real proof, computer-checked',
    position: 3,
    kind: 'proof',
    available: true,
    announced: 'August 2026',
    date: '2026-08', // sortable: newest-first on home
    claimants: 'Lech Mazur, with OpenAI GPT-5.6 Pro; digested by Terence Tao',
    label: 'computer-checked',
    confirmed: true, // docs/sources/sendov.md: full statement in Lean, no sorry, standard axioms only
    checkedHere: null,
    sources: [
      {
        title: 'Lech Mazur, A Computer-Assisted Proof of Sendov\'s Conjecture (5 August 2026)',
        url: 'https://www.proofatlas.ai/papers/sendov-conjecture/SENDOV_CONJECTURE_PROOF_AUGUST_5_2026.pdf',
      },
      {
        title: 'Terence Tao, A digestion of the proof of Sendov\'s conjecture (12 August 2026)',
        url: 'https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/',
      },
      {
        title: 'teorth/sendov: Lean formalization of Sendov\'s conjecture',
        url: 'https://github.com/teorth/sendov',
      },
      AI_DISCOVERIES,
    ],
  },
  {
    slug: 'navier-stokes',
    title: 'Navier–Stokes (forced version)',
    blurb: 'A Millennium Prize claim, not yet verified',
    position: 4,
    kind: 'proof',
    available: true,
    announced: 'September 2026',
    date: '2026-09', // sortable: newest-first on home
    claimants: 'OpenAI (an unreleased internal model)',
    label: 'unverified',
    confirmed: true, // docs/sources/navier-stokes.md: Clay "apparently been settled… deliberately unhurried", no independent verification
    checkedHere: null,
    sources: [
      {
        title: 'OpenAI, Finite Time Blowup for Navier–Stokes (paper, 8 September 2026)',
        url: 'https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf',
      },
      {
        title: 'openai/NavierStokesAndEuler: OpenAI\'s Lean formalization',
        url: 'https://github.com/openai/NavierStokesAndEuler',
      },
      {
        title: 'C. Fefferman, the official Clay problem statement (statements A–D)',
        url: 'https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf',
      },
      {
        title: 'Clay Mathematics Institute, statement of 11 September 2026',
        url: 'https://www.claymath.org/news/navier-stokes-announcement',
      },
      {
        title: 'Clay Mathematics Institute, Millennium Prize rules',
        url: 'https://www.claymath.org/millennium-problems/rules/',
      },
      {
        title: 'Tristan Buckmaster, statement of 8 September 2026',
        url: 'https://cims.nyu.edu/~tristanb/statement.pdf',
      },
      {
        title: 'Bastounis, Circelli and Hansen, Navier-Stokes lost in translation (arXiv, 6 October 2026)',
        url: 'https://arxiv.org/abs/2610.08144',
      },
      {
        title: 'Navier–Stokes priority controversy (Wikipedia, secondary)',
        url: 'https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_priority_controversy',
      },
    ],
  },
  {
    slug: 'riemann-hypothesis',
    title: 'The Riemann hypothesis',
    blurb: 'A 17-million-line Lean proof, certified by the Lean community; no readable write-up yet',
    position: 5,
    kind: 'proof',
    available: false,
    announced: '20 November 2026',
    date: '2026-11-20', // sortable: newest-first on home
    claimants: "Levent Alpöge, with Anthropic's Claude",
    // The Lean FRO/Mathlib statement certifies RH only. Alpöge also claims the
    // generalized hypothesis for Dirichlet L-functions; that part is not certified.
    label: 'computer-checked',
    confirmed: false, // read 2026-12-07 via the sources below; flips once docs/sources/riemann-hypothesis.md is written
    checkedHere: null,
    sources: [
      {
        title: 'Levent Alpöge, release note (20 November 2026)',
        url: 'https://alpo.ge/remark.pdf',
      },
      {
        title: 'Lean FRO and Mathlib Initiative, Lean verification of the Riemann Hypothesis (joint statement, 21 November 2026)',
        url: 'https://leanprover-community.github.io/blog/posts/riemann-hypothesis/',
      },
      {
        title: 'Clay Mathematics Institute, Millennium Prize Problems update (4 December 2026)',
        url: 'https://www.claymath.org/news/millennium-prize-problems-update/',
      },
      {
        title: 'Michael Rubinstein, notes on the Alpöge/Claude proof (secondary)',
        url: 'https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/',
      },
    ],
  },
  {
    slug: 'matrix-multiplication',
    title: 'Matrix multiplication exponent (9/4)',
    blurb: 'Claims the exact cost of multiplying large tables of numbers; not yet independently checked',
    position: 6,
    kind: 'proof',
    available: false,
    announced: '24 November 2026',
    date: '2026-11-24', // sortable: newest-first on home
    claimants: 'OpenAI (an unnamed internal model)',
    // The 9/4 upper bound was already known and has independent expositions. The
    // new part, the matching lower bound, has none yet, and OpenAI's Lean covers
    // division-free circuits while the paper's model allows division.
    label: 'unverified',
    confirmed: false, // read 2026-12-07; flips once docs/sources/matrix-multiplication.md is written
    checkedHere: null,
    sources: [
      {
        title: 'OpenAI, The matrix multiplication exponent is nine fourths (preprint, 24 November 2026)',
        url: 'https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf',
      },
      {
        title: 'OpenAI, the preprint README and Lean scope',
        url: 'https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md',
      },
      {
        title: 'Doğan, Lysikov, Sakabe and Walter, Tensor value and the 9/4 bound (arXiv, upper bound only)',
        url: 'https://arxiv.org/abs/2611.09716',
      },
      {
        title: "Amir Shpilka, Exposition of OpenAI's matrix multiplication in exponent 9/4 (ECCC, upper bound only)",
        url: 'https://eccc.weizmann.ac.il/report/2026/281/',
      },
    ],
  },
];
