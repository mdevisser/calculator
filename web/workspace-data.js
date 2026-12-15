// The workspace's content: subjects, problems and prerequisite topics. Edit this
// file to add a subject or a problem; the menu, overviews and map pick it up.
// A classic script that assigns to globalThis (file:// blocks modules and fetch),
// so the page loads it by <script src> and Node tests import it for its side effect.
//
// Rules (CLAUDE.md teaching rules; tests enforce them):
// - Section text comes from primary sources or the former lessons, never a guess.
//   null means "Not written yet", and the page says so.
// - sections.key_idea stays null until worked out with Michael in a session.
// - trust.confirmed flips to true only after reading the primary sources.
// - checked_here names a fixture; the badge shows only while its committed verdict
//   is CONFIRMED.
// - Millennium statuses are the Clay Institute's own words.
// - Section and brief text is trusted HTML written in this repo. Anything the user
//   types is escaped by the page, never stored here.

globalThis.TRUST_LABELS = {
  "refereed": "Refereed",
  "computer-checked": "Computer-checked proof",
  "experts-say-correct": "Experts say correct",
  "unverified": "Unverified claim"
};

globalThis.KEY_IDEA_PENDING = "We'll work this out together in a session.";

globalThis.VISUAL_HTML = {
  "euler": "<p>Change any number and watch it break.</p>\n<form class=\"calc\" id=\"calc\" autocomplete=\"off\">\n<div class=\"row\">\n<div><label for=\"k\">Power</label><input id=\"k\" value=\"5\" inputmode=\"numeric\"></div>\n<div><label for=\"terms\">Numbers to add (+ between)</label><input id=\"terms\" value=\"27 + 84 + 110 + 133\"></div>\n<div><label for=\"rhs\">Should equal this number to the same power</label><input id=\"rhs\" value=\"144\" inputmode=\"numeric\"></div>\n</div>\n<output id=\"calc-out\" aria-live=\"polite\"></output>\n</form>\n<p class=\"sub\" style=\"margin-top:.5rem\">Every digit is kept, with no rounding anywhere.\nTry a 4th-power one too: power <code>4</code>, numbers\n<code>95800 + 217519 + 414560</code>, equals <code>422481</code>. That's the\nsmallest one there is, found by Roger Frye in 1988 with a computer search, after\nElkies showed where to look.</p>\n<h4>Try it in a spreadsheet</h4>\n<p>Open Excel, Numbers or Google Sheets and type these in exactly.</p>\n<p><b>Part 1 · the 5th-power answer works.</b></p>\n<div class=\"math mono\">\nA1: =27^5<br>A2: =84^5<br>A3: =110^5<br>A4: =133^5<br>\nA5: =SUM(A1:A4) &nbsp;← the four added up<br>\nA6: =144^5<br>\nA7: =A5-A6 &nbsp;← should be 0\n</div>\n<p>A7 shows <b>0</b>: both sides are exactly 61,917,364,224. These numbers have 11\ndigits, small enough for a spreadsheet to keep every one.</p>\n<p><b>Part 2 · the trap.</b> Now try a number the size of the 4th-power answer, and ask\na question any child can answer: a number plus 1, minus that same number, is what?</p>\n<div class=\"math mono\">\nB1: =422481^4<br>\nB2: =B1+1-B1 &nbsp;← obviously 1\n</div>\n<p>B2 shows <b>0</b>. B1 has 23 digits, but a spreadsheet keeps only about\n<b>15</b>. The “+1” falls off the end, and nothing warns you.</p>\n<div class=\"callout warn\">\nSmall numbers: the spreadsheet is right. Big numbers: it's <b>confidently wrong</b>.\nA rounding tool can say two things are equal when they aren't, which would be a fake\ncounterexample. That's why this workbench never rounds when it checks.\n</div>\n<p class=\"sub\">We tested the same arithmetic spreadsheets use (in Node), not each\nspreadsheet app. If yours shows something different, that's interesting in its own\nright.</p>",
  "jacobian": "<p>Type any point, or pick A, B or C from above. Fractions like <code>13/2</code>\nand decimals like <code>0.5</code> are fine.</p>\n<form class=\"calc\" id=\"jc\" autocomplete=\"off\">\n<div class=\"row three\">\n<div><label for=\"jx\">x</label><input id=\"jx\" value=\"1\"></div>\n<div><label for=\"jy\">y</label><input id=\"jy\" value=\"-3/2\"></div>\n<div><label for=\"jz\">z</label><input id=\"jz\" value=\"13/2\"></div>\n</div>\n<div class=\"pick\" id=\"jc-pick\" aria-label=\"Fill in a point from above\"></div>\n<output id=\"jc-out\" aria-live=\"polite\"></output>\n</form>\n<p class=\"sub\" style=\"margin-top:.5rem\">Every fraction is kept exactly, with no\nrounding. Try your own numbers: the output moves, but the stretch factor stays\n−2.</p>\n<p>This workbench's own verifier checked the same map a harder way. It works out\nthe stretch factor as a formula, built from terms with up to six x's, y's and z's\nmultiplied together, and everything cancels except −2. Then it checks the three points. That's the \"Checked\nhere\" badge above, and the details are in the <a href=\"checks.html\">check\nledger</a>.</p>",
  "sendov": "<p>Drag the <b class=\"sv-key-root\">blue roots</b> anywhere inside the circle (or\nclick one and use the arrow keys). The <b class=\"sv-key-spot\">orange squares</b>\nare the flat spots. Each root has a line to its nearest flat spot. Try to make a\nline longer than 1. You can't.</p>\n<div class=\"sv-wrap\">\n<svg id=\"sv\" viewBox=\"-1.35 -1.35 2.7 2.7\" role=\"img\"\naria-label=\"Roots and flat spots inside a circle of radius 1\"></svg>\n<div>\n<ol id=\"sv-readout\" class=\"sv-readout\" aria-live=\"polite\"></ol>\n<button type=\"button\" id=\"sv-reset\">Reset</button>\n</div>\n</div>\n<p class=\"sub\">This picture uses rounded math, fine for seeing, not proof. The proof is the part Lean checked. Four roots is also a case settled long ago (it was known up to 8 roots), so the picture shows what the guess says, not the new part of the proof.</p>"
};

globalThis.WORKSPACE = {
  "subjects": [
    {
      "id": "ai-era",
      "name": "AI-era results",
      "blurb": "Results AI helped produce since 2026, each with how sure anyone is."
    },
    {
      "id": "millennium",
      "name": "Millennium problems",
      "blurb": "The seven Prize Problems of the Clay Mathematics Institute, with $1 million allocated to the solution of each. Statuses are Clay's own words (read 14 Dec 2026)."
    },
    {
      "id": "background",
      "name": "Background",
      "blurb": "Older results that show how a counterexample gets checked."
    },
    {
      "id": "cryptography",
      "name": "Cryptography",
      "blurb": "The math that keeps messages secret, and what AI has (and hasn't) done to it. As of 14 Dec 2026 no AI result has broken encryption in use."
    }
  ],
  "problems": [
    {
      "id": "jacobian",
      "subject": "ai-era",
      "title": "The Jacobian conjecture (dimension ≥ 3)",
      "short": "Jacobian (dim ≥ 3)",
      "field": "Algebra",
      "status": "partial",
      "status_label": "Refuted in dimension ≥ 3; planar case open",
      "kind": "Counterexample",
      "announced": "20 July 2026",
      "claimants": "Levent Alpöge, crediting Akhil Mathew and Claude Fable 5",
      "solved_by": "Levent Alpöge (counterexample, dimension ≥ 3)",
      "year_posed": 1939,
      "trust": {
        "label": "computer-checked",
        "confirmed": true
      },
      "checked_here": "jacobian/alpoge-2026",
      "prerequisites": [
        "polynomials",
        "multivariable-calculus",
        "linear-algebra"
      ],
      "related": [
        "sendov",
        "euler"
      ],
      "difficulty_to_understand": 2,
      "visual": "jacobian",
      "blurb": "An 87-year-old guess, broken in dimension 3 and up in July 2026. The two-dimensional case is still open.",
      "brief": "<p>Take a recipe that turns three numbers into three numbers, built only from adding, multiplying and whole-number powers. Suppose it stretches every tiny box by the same non-zero amount, everywhere. Can it still send two different points to the same place? An 87-year-old guess said no.</p><p>In July 2026 Levent Alpöge published a map that stretches by −2 everywhere yet sends three different points to one. So the guess is false in three dimensions and up. The two-dimensional case is still open.</p>",
      "brief_source": "the former Jacobian lesson and docs/sources/jacobian.md",
      "sections": {
        "plain": "<p>Start with a recipe that turns one number into another: <b>double it, then add\n1</b>. Mathematicians write <code>f(x) = 2x + 1</code>. Feed it 3 and you get\n2 × 3 + 1 = 7. Feed it 4 and you get 9.</p>\n<p>Inputs 1 apart came out 2 apart. That's true wherever you look: this recipe\n<b>stretches by 2 everywhere</b>. Call that its <b>stretch factor</b>. Because it\nstretches the same amount everywhere, two different inputs can never land on the\nsame output, and you can always undo it: subtract 1, then halve.</p>\n<p>Compare <b>squaring</b>: <code>x²</code> sends both 2 and −2 to 4. Its stretch\nfactor isn't the same everywhere. Near 0 it squashes everything flat, and that's\nwhere the two sides fold onto each other.</p>\n<h4>Moving to three numbers</h4>\n<p>Now take a recipe that turns <b>three</b> numbers (x, y, z) into three numbers.\nThink of a point in a room going to another point in the room. A point in a room\ntakes three numbers to pin down, so we say the room has three dimensions; how many\nnumbers make up a point, that's its dimension. A tiny box of\nstarting points lands as a tiny lopsided box. Its stretch factor is how many\ntimes bigger that box's volume gets. A minus sign means it's also flipped, like\na mirror image. Mathematicians call this number the <b>Jacobian\ndeterminant</b>.</p>\n<p>We only allow recipes built from adding, subtracting, multiplying and\nwhole-number powers, like <code>2x − 3x²y</code>. Written out, that's\n2 × x − 3 × x × x × y: in this notation xy means x × y, and x² means x × x.\nWith x = 1 and y = 2 it's 2 − 6 = −4. Recipes like this are called\n<b>polynomials</b>.</p>\n<h4>Keller's guess (1939)</h4>\n<p>Ott-Heinrich Keller asked, in 1939:</p>\n<div class=\"callout\">\nIf a polynomial recipe has <b>the same stretch factor everywhere</b>, and it isn't\nzero, can it ever send two different points to the same place? The guess: <b>no</b>.\nIt can always be undone by another polynomial recipe.\n</div>\n<p>With one number, the guess is true: the only polynomials with the same stretch\nfactor everywhere are straight lines like <code>2x + 1</code>. With two or more\nnumbers, it stayed unsettled from 1939 until 2026.</p>",
        "formal": null,
        "why_matters": "<p><b>Finding was hard, checking is easy.</b> Like Euler's, this is a single\nexample anyone can check: you just checked the three points yourself. The guess\nstood for 87 years.</p>\n<p><b>AI was credited with work leading to the map,</b> and computers had checked\nit within a day.</p>",
        "why_hard": null,
        "approaches": [
          {
            "year": 1939,
            "who": "Ott-Heinrich Keller",
            "what": "Poses the question"
          },
          {
            "year": 2026,
            "who": "Levent Alpöge",
            "what": "Publishes a counterexample in dimension 3 (20 July)"
          },
          {
            "year": 2026,
            "who": "Isabelle AFP and two Lean projects",
            "what": "Machine-check the stretch factor −2 and the collision"
          }
        ],
        "approaches_text": "<p>On <b>20 July 2026</b>, <b>Levent Alpöge</b> posted a recipe in three numbers.\nThe Isabelle write-up says the announcement credits <b>Akhil Mathew</b> with\nprompting the question and the AI system <b>Claude Fable</b> with work leading to\nthe map. Here it is,\ncomplete:</p>\n<div class=\"math mono\">\nfirst&nbsp; = (1 + xy)³·z + y²·(1 + xy)·(4 + 3xy)<br>\nsecond = y + 3x·(1 + xy)²·z + 3xy²·(4 + 3xy)<br>\nthird&nbsp; = 2x − 3x²y − x³z\n</div>\n<p>Its stretch factor is <b>−2 at every point</b>: every tiny box doubles in volume\nand comes out flipped. Yet three different points all\nland in the same place:</p>\n<div class=\"math mono\">\n(0, 0, −1/4) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ (−1/4, 0, 0)<br>\n(1, −3/2, 13/2) &nbsp;&nbsp;→ (−1/4, 0, 0)<br>\n(−1, 3/2, 13/2) &nbsp;&nbsp;→ (−1/4, 0, 0)\n</div>\n<p>So Keller's guess is false in dimension 3. Adding extra numbers that the recipe\nleaves untouched gives a counterexample in every dimension above 3 too.</p>\n<p>Within a day, others had checked it by computer: two\n<b>Lean</b> versions (Dean Cureton's and Alex Harrison's) and an\n<b>Isabelle</b> version (Freitas Ramos, Hulak and de Queiroz). Lean and\nIsabelle are programming languages for proofs, where a small trusted program\nchecks every step.</p>\n<p class=\"sub\">Not yet in a peer-reviewed journal, and we found no full write-up from\nAlpöge yet. We couldn't read his post itself, so the map here comes from the three\ncomputer checks, which write it identically.</p>",
        "key_idea": null,
        "still_open": "<p>The two-dimensional case: a recipe that turns two numbers into two numbers.\nNobody knows whether Keller's guess holds there. Also open: how the work was\ndivided between Alpöge, Mathew and the AI, and the formal write-up.</p>",
        "people": null,
        "questions": [],
        "sources": [
          {
            "title": "Levent Alpöge, the announcement on X (20 July 2026)",
            "url": "https://x.com/__alpoge__/status/2079028340955197566",
            "kind": "primary"
          },
          {
            "title": "Freitas Ramos, Hulak and de Queiroz, Formal Verification of an Explicit Counterexample to the Jacobian Conjecture (Isabelle AFP)",
            "url": "https://isa-afp.org/entries/Jacobian_Counterexample.html",
            "kind": "primary"
          },
          {
            "title": "Dean Cureton, the counterexample in Lean 4 (deancureton/jacobian)",
            "url": "https://github.com/deancureton/jacobian/tree/0d4a9212d874226ad81ce5a926becddfa94e6a88",
            "kind": "primary"
          },
          {
            "title": "Alex Harrison, a second Lean certificate (DrAlexHarrison/jacobian-anatomy)",
            "url": "https://github.com/DrAlexHarrison/jacobian-anatomy/tree/74808fb2e1c1691b0007576ba0508e5e7cdcb1e3",
            "kind": "primary"
          },
          {
            "title": "List of mathematical discoveries by artificial intelligence (Wikipedia, secondary)",
            "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence",
            "kind": "secondary"
          }
        ]
      }
    },
    {
      "id": "sendov",
      "subject": "ai-era",
      "title": "Sendov's conjecture",
      "short": "Sendov's conjecture",
      "field": "Complex analysis",
      "status": "solved",
      "status_label": "Proved, computer-checked",
      "kind": "Proof",
      "announced": "August 2026",
      "claimants": "Lech Mazur, with OpenAI GPT-5.6 Pro; digested by Terence Tao",
      "solved_by": "Lech Mazur, with OpenAI GPT-5.6 Pro",
      "year_posed": 1958,
      "trust": {
        "label": "computer-checked",
        "confirmed": true
      },
      "checked_here": null,
      "prerequisites": [
        "complex-numbers",
        "polynomials",
        "derivatives",
        "proof-assistants"
      ],
      "related": [
        "jacobian"
      ],
      "difficulty_to_understand": 2,
      "visual": "sendov",
      "blurb": "A 68-year-old guess about roots and flat spots, now proved with AI and checked by computer.",
      "brief": "<p>A root of a polynomial is a number it turns into zero. Between any two roots there is always a flat spot, where the polynomial stops changing for a moment. Around 1958 Blagovest Sendov guessed this carries over to roots on the map of complex numbers: if all the roots sit inside or on a circle of radius 1, every root has a flat spot within distance 1 of it.</p><p>It was known for up to 8 roots, but not in general. In August 2026 Lech Mazur published a proof made with OpenAI's GPT-5.6 Pro, and a separate Lean formalization checks the exact statement.</p>",
      "brief_source": "the former Sendov lesson and docs/sources/sendov.md",
      "sections": {
        "plain": "<p>Start with a simple recipe for turning a number into another number:\n<b>square it, then subtract 1</b>. Mathematicians write that as\n<code>p(x) = x² − 1</code>. Feed it 3 and you get 3 × 3 − 1 = 8.</p>\n<p>A <b>root</b> is a number the recipe turns into zero. Here there are two:\n1 (because 1 × 1 − 1 = 0) and −1 (because −1 × −1 − 1 = 0).</p>\n<p>Draw the recipe as a curve and it dips below the ground between those two roots,\nthen comes back up. Somewhere in between, at 0, it is perfectly <b>flat</b>: the\nbottom of the valley. That isn't luck. Between any two roots there is always a flat\nspot. That has been known since the 1690s.</p>\n<h4>Moving from a line to a map</h4>\n<p>Mathematicians also use numbers that are points on a flat map, not just on a line.\n(They're called <i>complex numbers</i>; you won't need anything about them except\nthat each one is a point.) A recipe like <code>x² − 1</code> still has roots on the\nmap, and it still has flat spots: points where the recipe stops changing for a\nmoment.</p>\n<h4>Sendov's guess (around 1958)</h4>\n<p>Blagovest Sendov, a Bulgarian mathematician, guessed:</p>\n<div class=\"callout\">\nPut all of a recipe's roots inside or on a circle of radius 1. Then <b>every root has a\nflat spot within distance 1 of it.</b>\n</div>\n<p>Our example sits right on the edge: roots at 1 and −1, flat spot at 0, and each\nroot is <b>exactly</b> 1 away. So the guess, if true, can't be improved.</p>\n<h4>Why nobody could settle it</h4>\n<p>It's a claim about <i>every</i> recipe, with any number of roots, placed\n<i>anywhere</i> in the circle. Mathematicians proved it for recipes with up to 8\nroots, and in 2020 Terence Tao proved it for recipes with a very large number of\nroots. Everything in between stayed open.</p>",
        "formal": null,
        "why_matters": "<p><b>It's a proof, not a counterexample.</b> Euler's guess fell to a single example\nanyone can check. Here there's no example to point at: the claim covers infinitely\nmany cases, and the trust comes from the computer check and from Tao's\nreading.</p>\n<p><b>An AI did a large share of the mathematics.</b> A person directed it and takes\nresponsibility for it, but the paper says the AI's part went well beyond\ntidying up the writing.</p>",
        "why_hard": null,
        "approaches": [
          {
            "year": 1958,
            "who": "Blagovest Sendov",
            "what": "Makes the guess (around 1958)"
          },
          {
            "year": 2026,
            "who": "Lech Mazur, with GPT-5.6 Pro",
            "what": "Publishes a computer-assisted proof (5 August)"
          },
          {
            "year": 2026,
            "who": "Terence Tao",
            "what": "Publishes a digestion of the proof (12 August)"
          }
        ],
        "approaches_text": "<p>In early August 2026, <b>Lech Mazur</b> posted <i>A Computer-Assisted Proof of\nSendov's Conjecture</i> (dated 5 August), covering every recipe with 2 or more\nroots. His paper says the AI system <b>OpenAI GPT-5.6 Pro</b> played \"a\nsubstantial role in the discovery and derivation of the mathematics\". Mazur\ndirected it, chose and reconciled its output, and takes responsibility for the\nclaims.</p>\n<p>The proof was also written in <b>Lean</b>, a programming language for proofs. In\nLean, every single step has to be justified, and a small, trusted checking program\nconfirms the whole thing. If even one step is missing, it refuses.</p>\n<p>On 12 August, <b>Terence Tao</b>, one of the world's leading mathematicians,\npublished a \"digestion\" of the proof. He simplified it, proved a stronger statement, and re-checked it in Lean with an AI agent's help: about 15,000 lines,\ndown from about 90,000. His Lean version states Sendov's conjecture in full, with no\ngaps left to fill.</p>\n<p class=\"sub\">Not yet in a peer-reviewed journal. Mazur's own Lean check proves the theorem but, he notes, doesn't follow his written paper line by line.</p>",
        "key_idea": null,
        "still_open": "<p>The result hasn't been through peer review yet. Tao's digestion is the first\nstep to understanding <i>why</i> it's true, not just <i>that</i> it is, and that is\nwhat the key idea above is for.</p>",
        "people": null,
        "questions": [],
        "sources": [
          {
            "title": "Lech Mazur, A Computer-Assisted Proof of Sendov's Conjecture (5 August 2026)",
            "url": "https://www.proofatlas.ai/papers/sendov-conjecture/SENDOV_CONJECTURE_PROOF_AUGUST_5_2026.pdf",
            "kind": "primary"
          },
          {
            "title": "Terence Tao, A digestion of the proof of Sendov's conjecture (12 August 2026)",
            "url": "https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/",
            "kind": "primary"
          },
          {
            "title": "teorth/sendov: Lean formalization of Sendov's conjecture",
            "url": "https://github.com/teorth/sendov",
            "kind": "primary"
          },
          {
            "title": "List of mathematical discoveries by artificial intelligence (Wikipedia, secondary)",
            "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence",
            "kind": "secondary"
          }
        ]
      }
    },
    {
      "id": "matrix-multiplication",
      "subject": "ai-era",
      "title": "Matrix multiplication exponent (9/4)",
      "short": "Matrix mult. 9/4",
      "field": "Algorithms",
      "status": "open",
      "status_label": "Claim, unverified",
      "kind": "Proof",
      "announced": "24 November 2026",
      "claimants": "OpenAI (an unnamed internal model)",
      "solved_by": null,
      "year_posed": null,
      "trust": {
        "label": "unverified",
        "confirmed": false
      },
      "checked_here": null,
      "prerequisites": [
        "linear-algebra",
        "computational-complexity"
      ],
      "related": [
        "p-vs-np"
      ],
      "difficulty_to_understand": 3,
      "visual": "matrix-multiplication",
      "blurb": "Claims the exact cost of multiplying large tables of numbers; not yet independently checked",
      "brief": null,
      "brief_source": null,
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": null,
        "why_hard": null,
        "approaches": [
          {
            "year": 2026,
            "who": "OpenAI",
            "what": "Preprint claims the exponent is 9/4 (24 November). Not yet read here.",
            "claim": true
          }
        ],
        "approaches_text": null,
        "key_idea": null,
        "still_open": null,
        "people": null,
        "questions": [],
        "sources": [
          {
            "title": "OpenAI, The matrix multiplication exponent is nine fourths (preprint, 24 November 2026)",
            "url": "https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf",
            "kind": "primary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          },
          {
            "title": "OpenAI, the preprint README and Lean scope",
            "url": "https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md",
            "kind": "primary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          },
          {
            "title": "Doğan, Lysikov, Sakabe and Walter, Tensor value and the 9/4 bound (arXiv, upper bound only)",
            "url": "https://arxiv.org/abs/2611.09716",
            "kind": "secondary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          },
          {
            "title": "Amir Shpilka, Exposition of OpenAI's matrix multiplication in exponent 9/4 (ECCC, upper bound only)",
            "url": "https://eccc.weizmann.ac.il/report/2026/281/",
            "kind": "secondary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          }
        ]
      }
    },
    {
      "id": "riemann",
      "subject": "millennium",
      "title": "Riemann hypothesis",
      "short": "Riemann hypothesis",
      "field": "Number theory",
      "status": "open",
      "status_label": "Active (Clay)",
      "solved_by": null,
      "year_posed": 1859,
      "trust": {
        "label": "computer-checked",
        "confirmed": false,
        "about": "the November 2026 AI-assisted proof claim"
      },
      "checked_here": null,
      "prerequisites": [
        "prime-numbers",
        "complex-analysis",
        "infinite-series",
        "analytic-number-theory"
      ],
      "related": [
        "bsd"
      ],
      "difficulty_to_understand": 4,
      "visual": "riemann",
      "brief": "<p>The prime numbers (2, 3, 5, 7, 11, …) thin out as you go along, and on average they do it in a known way: that's the prime number theorem. The Riemann hypothesis is about the <em>deviation</em> from that average, how far the real count can stray.</p><p>Riemann stated it in 1859 through a function called zeta: all of zeta's \"non-obvious\" zeros should be complex numbers whose real part is exactly 1/2. It has been checked for the first 10 trillion of them, but no amount of checking covers them all, so it needs a proof.</p><p>Clay lists it as Active. Its problem page doesn't mention the November 2026 AI-assisted proof claim, and this workspace hasn't read that claim's sources yet.</p>",
      "brief_source": "Clay Mathematics Institute, Riemann Hypothesis page (read 14 Dec 2026)",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": "<p>Clay: a proof that it holds for every interesting solution \"would shed light on many of the mysteries surrounding the distribution of prime numbers.\"</p>",
        "why_hard": null,
        "approaches": [
          {
            "year": 1859,
            "who": "Bernhard Riemann",
            "what": "States it in his paper on the primes"
          },
          {
            "year": 2026,
            "who": "Levent Alpöge, with Claude",
            "what": "Claimed proof in Lean (20 November). Sources not read here yet.",
            "claim": true
          }
        ],
        "approaches_text": null,
        "key_idea": null,
        "still_open": null,
        "people": "<p>Riemann stated it in 1859. Clay's official problem description is by E. Bombieri.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Clay Mathematics Institute, Riemann Hypothesis",
            "url": "https://www.claymath.org/millennium/riemann-hypothesis/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Official problem description by E. Bombieri",
            "url": "https://www.claymath.org/wp-content/uploads/2022/05/riemann.pdf",
            "kind": "primary",
            "note": "not read yet"
          },
          {
            "title": "Levent Alpöge, release note (20 November 2026)",
            "url": "https://alpo.ge/remark.pdf",
            "kind": "primary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          },
          {
            "title": "Lean FRO and Mathlib Initiative, Lean verification of the Riemann Hypothesis (joint statement, 21 November 2026)",
            "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
            "kind": "primary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          },
          {
            "title": "Clay Mathematics Institute, Millennium Prize Problems update (4 December 2026)",
            "url": "https://www.claymath.org/news/millennium-prize-problems-update/",
            "kind": "primary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          },
          {
            "title": "Michael Rubinstein, notes on the Alpöge/Claude proof (secondary)",
            "url": "https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/",
            "kind": "secondary",
            "note": "listed on the 7 Dec branch; not read in this workspace yet"
          }
        ]
      }
    },
    {
      "id": "p-vs-np",
      "subject": "millennium",
      "title": "P vs NP",
      "short": "P vs NP",
      "field": "Computational complexity",
      "status": "open",
      "status_label": "Unsolved (Clay)",
      "solved_by": null,
      "year_posed": null,
      "trust": null,
      "checked_here": null,
      "prerequisites": [
        "computational-complexity"
      ],
      "related": [
        "matrix-multiplication"
      ],
      "difficulty_to_understand": 2,
      "visual": "p-vs-np",
      "brief": "<p>If it's easy to check that an answer is correct, is it also easy to find the answer? That's the whole question.</p><p>Clay's example: you have N cities to visit, and you want a route that never visits a city twice. If someone hands you a route, you can quickly check it. Finding one yourself is far harder. P vs NP asks whether that difference is real, or whether a clever enough method could always make finding as easy as checking.</p>",
      "brief_source": "Clay Mathematics Institute, P vs NP page (read 14 Dec 2026)",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": null,
        "why_hard": null,
        "approaches": [],
        "approaches_text": null,
        "key_idea": null,
        "still_open": null,
        "people": "<p>Clay's official problem description is by Stephen Cook.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Clay Mathematics Institute, P vs NP",
            "url": "https://www.claymath.org/millennium/p-vs-np/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Official problem description by Stephen Cook",
            "url": "https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf",
            "kind": "primary",
            "note": "not read yet"
          }
        ]
      }
    },
    {
      "id": "navier-stokes",
      "subject": "millennium",
      "title": "Navier–Stokes",
      "short": "Navier–Stokes",
      "field": "Fluids (PDEs)",
      "status": "open",
      "status_label": "Active (Clay)",
      "kind": "Proof",
      "announced": "September 2026",
      "claimants": "OpenAI (an unreleased internal model)",
      "solved_by": null,
      "year_posed": null,
      "trust": {
        "label": "unverified",
        "confirmed": true,
        "about": "OpenAI's September 2026 claim about the forced version"
      },
      "checked_here": null,
      "prerequisites": [
        "pdes",
        "multivariable-calculus"
      ],
      "related": [
        "yang-mills"
      ],
      "difficulty_to_understand": 4,
      "visual": "navier-stokes",
      "blurb": "A Millennium Prize claim from OpenAI, made in September 2026 and not yet verified.",
      "brief": "<p>The Navier–Stokes equations govern how fluids like water and air flow. For decades nobody could answer the most basic questions about them: do solutions exist, and are they unique? In practice: can a smooth flow stay smooth forever, or can swirls tighten until the speed at one point becomes infinite (a \"blow-up\")?</p><p>Clay lists it as Active. On 8 September 2026 OpenAI claimed an answer to the <em>forced</em> versions (statements C and D), by building a flow, pushed by an outside force, that blows up. That claim is unverified, and the unforced versions (A and B) are untouched by it.</p>",
      "brief_source": "Clay Mathematics Institute, Navier–Stokes Equation page (read 14 Dec 2026), and the former Navier–Stokes lesson with docs/sources/navier-stokes.md",
      "sections": {
        "plain": "<p>Water, air, honey and smoke are all <b>fluids</b>. In the 1800s, Claude-Louis\nNavier and George Stokes wrote down the rules for how a fluid moves: at every point,\nhow fast it's going and how that speed changes from one moment to the next. Those\nrules are the <b>Navier–Stokes equations</b>. Engineers use them every day to\ndesign planes and predict weather.</p>\n<p>Here's the puzzle. Start with a smooth, gentle flow, like a slowly stirred cup of\ntea. Does it stay smooth forever? Or can the swirls tighten so fast that, at some\nmoment, the speed at one point becomes <b>infinite</b>? Mathematicians call that a\n<b>blow-up</b>. If that happens, the equations stop giving a sensible answer at that point.</p>\n<h4>The Millennium Prize</h4>\n<p>In 2000 the Clay Mathematics Institute offered $1 million for settling this, one of\nseven \"Millennium Prize\" problems. The official statement allows four ways to win:</p>\n<ul>\n<li><b>Show it always stays smooth</b>, with nothing pushing on the fluid (two\nversions: open space and a repeating box). These are statements A and B.</li>\n<li><b>Show it can break down.</b> Here a smooth outside push is allowed: a\n<b>force</b>, like a gentle fan or a spoon that stirs for a while and then stops.\nThese are statements C and D.</li>\n</ul>\n<p>\"Forced\" just means that outside push is part of the setup.</p>\n<h4>Why it's hard</h4>\n<p>Energy in a fluid can pour into smaller and smaller swirls. A computer can follow\nswirls down to some size, but in a blow-up the action keeps shrinking below any size a computer can follow. So you can't just simulate it: you need an argument that covers\nevery possible flow, or builds one exact flow that provably breaks.</p>",
        "formal": null,
        "why_matters": "<p><b>It's a Millennium Prize problem.</b> Only one of the seven (the Poincaré\nconjecture) has ever been accepted as resolved. If this claim holds up, an AI system\nwill have produced the core of an argument at that level.</p>\n<p><b>It's a test of how we trust AI proofs.</b> A published critique argues that the Lean check and the written paper don't correspond, and that gap is exactly what experts are now\narguing about.</p>",
        "why_hard": null,
        "approaches": [
          {
            "year": 2000,
            "who": "Clay Mathematics Institute",
            "what": "Names it a Millennium Prize Problem"
          },
          {
            "year": 2026,
            "who": "OpenAI",
            "what": "Claims blow-up for the forced versions, C and D (8 September). Unverified.",
            "claim": true
          }
        ],
        "approaches_text": "<p>On 8 September 2026, <b>OpenAI</b> published a 165-page paper, <i>Finite Time\nBlowup for Navier–Stokes</i>, produced with an unreleased internal AI model. It\n<b>claims</b> to build a fluid that starts completely still, is pushed by a smooth\nforce that acts only in a limited region and for a limited time, and reaches\n<b>infinite speed in a finite time</b>, while its total energy stays bounded. It claims this holds for every thickness of fluid (how thick or sticky it is, like honey versus water), and that it settles statements C\nand D: the <b>forced</b> versions.</p>\n<p>OpenAI also published a version written in <b>Lean</b>, a programming language for\nproofs where a small trusted program checks every step, and a separate claim about\nthe Euler equations (a fluid with no thickness at all), with no force.</p>\n<p class=\"sub\">Without a push, the question (statements A and B) is untouched by this\nclaim and still completely open.</p>\n<h4>Who got there first is disputed</h4>\n<p>On the evening of 7 September, hours before OpenAI's announcement, mathematicians <b>Tristan Buckmaster</b> (NYU) and <b>Levent Alpöge</b> made public their own results: blow-ups with a smooth force for three\nrelated fluid equations, including the 3D Euler equations. Buckmaster's statement says they had the Boussinesq and Euler results on 15 August and checked them in Lean on 22 August,\ncredits the basic idea to Diego Córdoba and Luis Martínez-Zoroa, and says they used\nseveral AI models, including OpenAI's own Codex.</p>\n<p>Buckmaster says Alpöge was tipped that news of their progress had been passed to OpenAI. OpenAI\nsays its work is independent and that his use of its tools could not have\ninfluenced its result. Both sides are still telling different stories.</p>\n<h4>Can anyone check it yet?</h4>\n<p>Not yet. Unlike Euler's equation, there's no single example you can add up.</p>\n<p><b>The Lean version helps, but it isn't the end.</b> Lean confirms that every step\nof the computer version follows from the last.  But Lean only checks what was typed into it. On\n6 October, Bastounis, Circelli and Hansen argued that OpenAI's Lean version does not correspond to its written proof, so the Lean check doesn't vouch for the paper. Whether the Lean statement says exactly what\nthe paper and the prize mean is a job for human experts.</p>\n<p><b>Experts need time.</b> It's 165 pages of new argument. The Clay Institute's\nrules say a solution is considered only after it's published, at least <b>two\nyears</b> have passed, and the mathematical community generally accepts it. On 11 September the Institute acknowledged \"the announcement that the Navier-Stokes problem has apparently been settled\", and said its process \"is deliberately unhurried\".</p>\n<p>There's no picture here on purpose. A drawing of swirling water would suggest we\nunderstand the construction, and we don't yet.</p>",
        "key_idea": null,
        "still_open": "<p>Whether the claim is right. Whether the Lean version matches the written argument.\nWho deserves credit. And the version most people mean when they say \"Navier–Stokes\":\nwith no push at all, does a smooth flow always stay smooth?</p>",
        "people": "<p>Clay's official problem description is by Charles L. Fefferman.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Clay Mathematics Institute, Navier–Stokes Equation",
            "url": "https://www.claymath.org/millennium/navier-stokes-equation/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "OpenAI, Finite Time Blowup for Navier–Stokes (paper, 8 September 2026)",
            "url": "https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf",
            "kind": "primary"
          },
          {
            "title": "openai/NavierStokesAndEuler: OpenAI's Lean formalization",
            "url": "https://github.com/openai/NavierStokesAndEuler",
            "kind": "primary"
          },
          {
            "title": "C. Fefferman, the official Clay problem statement (statements A–D)",
            "url": "https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf",
            "kind": "primary"
          },
          {
            "title": "Clay Mathematics Institute, statement of 11 September 2026",
            "url": "https://www.claymath.org/news/navier-stokes-announcement",
            "kind": "primary"
          },
          {
            "title": "Clay Mathematics Institute, Millennium Prize rules",
            "url": "https://www.claymath.org/millennium-problems/rules/",
            "kind": "primary"
          },
          {
            "title": "Tristan Buckmaster, statement of 8 September 2026",
            "url": "https://cims.nyu.edu/~tristanb/statement.pdf",
            "kind": "primary"
          },
          {
            "title": "Bastounis, Circelli and Hansen, Navier-Stokes lost in translation (arXiv, 6 October 2026)",
            "url": "https://arxiv.org/abs/2610.08144",
            "kind": "primary"
          },
          {
            "title": "Navier–Stokes priority controversy (Wikipedia, secondary)",
            "url": "https://en.wikipedia.org/wiki/Navier%E2%80%93Stokes_priority_controversy",
            "kind": "secondary"
          }
        ]
      }
    },
    {
      "id": "yang-mills",
      "subject": "millennium",
      "title": "Yang–Mills and the mass gap",
      "short": "Yang–Mills mass gap",
      "field": "Quantum field theory",
      "status": "open",
      "status_label": "Unsolved (Clay)",
      "solved_by": null,
      "year_posed": null,
      "trust": null,
      "checked_here": null,
      "prerequisites": [
        "quantum-field-theory",
        "pdes"
      ],
      "related": [
        "navier-stokes"
      ],
      "difficulty_to_understand": 5,
      "visual": "yang-mills",
      "brief": "<p>The Yang–Mills equations come from physics. Experiments and computer simulations suggest that their quantum versions have a \"mass gap\": the lightest thing they describe still has some mass, rather than energies going all the way down to zero.</p><p>Nobody knows a proof. The problem asks for one, from the mathematics alone.</p>",
      "brief_source": "Clay Mathematics Institute, Yang–Mills & the Mass Gap page (read 14 Dec 2026)",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": null,
        "why_hard": null,
        "approaches": [],
        "approaches_text": null,
        "key_idea": null,
        "still_open": null,
        "people": "<p>Clay's official problem description is by Arthur Jaffe and Edward Witten.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Clay Mathematics Institute, Yang–Mills & the Mass Gap",
            "url": "https://www.claymath.org/millennium/yang-mills-the-maths-gap/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Official problem description by Arthur Jaffe and Edward Witten",
            "url": "https://www.claymath.org/wp-content/uploads/2022/06/yangmills.pdf",
            "kind": "primary",
            "note": "not read yet"
          }
        ]
      }
    },
    {
      "id": "hodge",
      "subject": "millennium",
      "title": "Hodge conjecture",
      "short": "Hodge conjecture",
      "field": "Algebraic geometry",
      "status": "open",
      "status_label": "Unsolved (Clay)",
      "solved_by": null,
      "year_posed": null,
      "trust": null,
      "checked_here": null,
      "prerequisites": [
        "algebraic-geometry",
        "manifolds"
      ],
      "related": [
        "bsd",
        "poincare"
      ],
      "difficulty_to_understand": 5,
      "visual": "hodge",
      "brief": "<p>The solutions of a system of polynomial equations form a shape. The Hodge conjecture asks how much of that shape's topology (its holes and how it's put together) can itself be described by further polynomial equations.</p><p>It's known in some special cases, for example when the shape has fewer than four dimensions. In four dimensions it's unknown.</p>",
      "brief_source": "Clay Mathematics Institute, Hodge Conjecture page (read 14 Dec 2026)",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": null,
        "why_hard": null,
        "approaches": [],
        "approaches_text": null,
        "key_idea": null,
        "still_open": null,
        "people": "<p>Clay's official problem description is by Pierre Deligne.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Clay Mathematics Institute, Hodge Conjecture",
            "url": "https://www.claymath.org/millennium/hodge-conjecture/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Official problem description by Pierre Deligne",
            "url": "https://www.claymath.org/wp-content/uploads/2022/06/hodge.pdf",
            "kind": "primary",
            "note": "not read yet"
          }
        ]
      }
    },
    {
      "id": "bsd",
      "subject": "millennium",
      "title": "Birch and Swinnerton-Dyer conjecture",
      "short": "Birch–Swinnerton-Dyer",
      "field": "Number theory",
      "status": "open",
      "status_label": "Unsolved (Clay)",
      "solved_by": null,
      "year_posed": null,
      "trust": null,
      "checked_here": null,
      "prerequisites": [
        "elliptic-curves",
        "analytic-number-theory"
      ],
      "related": [
        "riemann",
        "hodge"
      ],
      "difficulty_to_understand": 4,
      "visual": "bsd",
      "brief": "<p>An elliptic curve is the set of solutions of a cubic equation in two variables, like the y² = x³ − 2 in the picture. These curves turn up all over mathematics: in Wiles' proof of Fermat's Last Theorem, in splitting numbers into primes, and in cryptography.</p><p>The conjecture connects two ways of counting. One counts the curve's points when you do arithmetic with remainders after dividing by a prime p. The other is the \"rank\" of its points with fraction coordinates, roughly how many independent starting points (like P in the picture) you need to build them all. Much experimental evidence supports it.</p>",
      "brief_source": "Clay Mathematics Institute, Birch and Swinnerton-Dyer Conjecture page (read 14 Dec 2026). The gloss on \"rank\" is ours, to check against Wiles' official description",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": "<p>Clay: elliptic curves \"arise in many areas: Wiles' proof of the Fermat Conjecture, factorization of numbers into primes, and cryptography.\"</p>",
        "why_hard": null,
        "approaches": [],
        "approaches_text": null,
        "key_idea": null,
        "still_open": null,
        "people": "<p>Clay's official problem description is by Andrew Wiles.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Clay Mathematics Institute, Birch and Swinnerton-Dyer Conjecture",
            "url": "https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Official problem description by Andrew Wiles",
            "url": "https://www.claymath.org/wp-content/uploads/2022/05/birchswin.pdf",
            "kind": "primary",
            "note": "not read yet"
          }
        ]
      }
    },
    {
      "id": "poincare",
      "subject": "millennium",
      "title": "Poincaré conjecture",
      "short": "Poincaré conjecture",
      "field": "Topology",
      "status": "solved",
      "status_label": "Solved (Clay)",
      "solved_by": "Grigoriy Perelman",
      "year_posed": 1904,
      "trust": null,
      "checked_here": null,
      "prerequisites": [
        "topology",
        "manifolds"
      ],
      "related": [
        "hodge"
      ],
      "difficulty_to_understand": 3,
      "visual": "poincare",
      "brief": "<p>In 1904 Henri Poincaré asked whether the three-dimensional sphere is the only three-dimensional shape that is \"simply connected\", meaning every loop in it can be shrunk to a point (the picture shows what that means).</p><p>Grigoriy Perelman answered yes, in preprints posted in 2002 and 2003, and showed more besides: every three-dimensional shape is built from standard pieces, each with one of eight well-understood geometries. Clay announced the prize for him on 18 March 2010.</p>",
      "brief_source": "Clay Mathematics Institute, Poincaré Conjecture page (read 14 Dec 2026)",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": null,
        "why_hard": null,
        "approaches": [
          {
            "year": 1904,
            "who": "Henri Poincaré",
            "what": "Asks the question"
          },
          {
            "year": 2002,
            "who": "Grigoriy Perelman",
            "what": "Posts the first of his preprints (2002–2003)"
          },
          {
            "year": 2010,
            "who": "Clay Mathematics Institute",
            "what": "Announces the prize for Perelman (18 March)"
          }
        ],
        "approaches_text": null,
        "key_idea": null,
        "still_open": null,
        "people": "<p>Henri Poincaré asked it; Grigoriy Perelman resolved it. Clay's official problem description is by John Milnor.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Clay Mathematics Institute, Poincaré Conjecture",
            "url": "https://www.claymath.org/millennium/poincare-conjecture/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Official problem description by John Milnor",
            "url": "https://www.claymath.org/wp-content/uploads/2022/06/poincare.pdf",
            "kind": "primary",
            "note": "not read yet"
          }
        ]
      }
    },
    {
      "id": "euler",
      "subject": "background",
      "title": "Euler's sum of powers",
      "short": "Euler's sum of powers",
      "field": "Number theory",
      "status": "solved",
      "status_label": "Refuted (counterexample, 1966)",
      "kind": "Counterexample",
      "announced": "1966",
      "claimants": "L. J. Lander and T. R. Parkin",
      "solved_by": "L. J. Lander and T. R. Parkin",
      "year_posed": 1769,
      "trust": {
        "label": "refereed",
        "confirmed": true
      },
      "checked_here": "euler/lander-parkin-1966",
      "prerequisites": [
        "polynomials"
      ],
      "related": [
        "jacobian"
      ],
      "difficulty_to_understand": 1,
      "visual": "euler",
      "blurb": "Four big numbers that broke a 200-year-old guess.",
      "brief": "<p>In 1769 Leonhard Euler guessed that to make a 5th power by adding other 5th powers, you need at least five of them (and likewise for every power). Showing that true means covering infinitely many cases. Showing it false needs just one example, but the numbers get huge fast.</p><p>In 1966 L. J. Lander and T. R. Parkin set the fastest computer of the day searching, and it found four that work. Finding it took a computer; checking it takes one addition.</p>",
      "brief_source": "the former Euler lesson, which cites Lander and Parkin, Bulletin of the AMS (1966)",
      "sections": {
        "plain": "<p>A <b>cube</b> is a number multiplied by itself three times: 3³ = 3 × 3 × 3 = 27.\nHere are three cubes that add up to another cube:</p>\n<div class=\"math\">3³ + 4³ + 5³ = 6³ &nbsp;→&nbsp; 27 + 64 + 125 = <b>216</b></div>\n<p>But you can <b>never</b> do it with just <b>two</b> cubes. That's proven: it's the\nsmallest case of Fermat's Last Theorem.</p>\n<h4>Euler's guess (1769)</h4>\n<p>Leonhard Euler, one of the greatest mathematicians ever, saw a pattern and guessed:</p>\n<div class=\"callout\">\nTo make a 3rd power out of other 3rd powers, you need at least <b>3</b> of them.<br>\nTo make a 4th power, you need at least <b>4</b>.<br>\nTo make a 5th power, you need at least <b>5</b>. And so on, forever.\n</div>\n<h4>Why nobody could settle it</h4>\n<p><b>Proving it true</b> means showing it holds for <i>every</i> power and <i>every</i>\nchoice of numbers. That's infinitely many cases, and nobody had a technique that could\ncover them. Even the two-number version (Fermat) took until 1995.</p>\n<p><b>Proving it false</b> needs just <b>one</b> example that breaks it, but the numbers\nget huge fast. 144⁵ is about 62 <i>billion</i>, and just the ways to pick four numbers\nunder 150 come to about <b>20 million</b>. That's hopeless by hand.</p>",
        "formal": null,
        "why_matters": "<p><b>It's the template for 2026.</b> The new AI results work exactly like this: finding\nthe example is the hard part, and checking it is easy enough for anyone.</p>\n<p><b>A great mind's pattern can be wrong.</b> Euler was guessing from small cases. The\ncounterexample only lives among much bigger numbers.</p>",
        "why_hard": null,
        "approaches": [
          {
            "year": 1769,
            "who": "Leonhard Euler",
            "what": "Makes the guess"
          },
          {
            "year": 1966,
            "who": "L. J. Lander and T. R. Parkin",
            "what": "Find four fifth powers that make a fifth power"
          },
          {
            "year": 1988,
            "who": "Noam Elkies; Roger Frye",
            "what": "A 4th-power counterexample, and the smallest one"
          }
        ],
        "approaches_text": "<p>In 1966, L. J. Lander and T. R. Parkin set a CDC 6600, the fastest computer of its\nday, to grind through the combinations. It found:</p>\n<div class=\"math\">27⁵ + 84⁵ + 110⁵ + 133⁵ = 144⁵ = <b>61,917,364,224</b></div>\n<p>That's <b>four</b> fifth powers, not five, so Euler was wrong. Their paper was famously\nabout two sentences long. <b>Finding</b> it took a computer; <b>checking</b> it takes\none addition.</p>",
        "key_idea": null,
        "still_open": "<p>The 4th-power case fell next. In 1986 Noam Elkies used deep theory to know\n<i>where</i> to look, because brute force couldn't reach numbers that big (published\n1988). For <b>6th powers and higher</b>, nobody knows yet whether Euler's guess\nsurvives.</p>",
        "people": null,
        "questions": [],
        "sources": [
          {
            "title": "L. J. Lander and T. R. Parkin, Bulletin of the AMS (1966)",
            "url": "https://www.ams.org/journals/bull/1966-72-06/S0002-9904-1966-11654-3/",
            "kind": "primary"
          },
          {
            "title": "Noam D. Elkies, Mathematics of Computation (1988)",
            "url": "https://www.ams.org/journals/mcom/1988-51-184/S0025-5718-1988-0930224-9/",
            "kind": "primary"
          }
        ]
      }
    },
    {
      "id": "factoring",
      "subject": "cryptography",
      "title": "Factoring and RSA",
      "short": "Factoring and RSA",
      "field": "Number theory / cryptography",
      "status": "open",
      "status_label": "Open: RSA-2048 not factored",
      "kind": "Rumor and records",
      "announced": "November 2026",
      "claimants": "Rumors relayed by Scott Aaronson; record by Stephen Weis with Claude",
      "solved_by": null,
      "year_posed": null,
      "trust": {
        "label": "unverified",
        "confirmed": true,
        "about": "the rumored fast factoring method, which no lab has published"
      },
      "checked_here": null,
      "prerequisites": [
        "public-key-cryptography",
        "integer-factoring"
      ],
      "related": [
        "p-vs-np",
        "lattice-encryption"
      ],
      "difficulty_to_understand": 2,
      "visual": "factoring",
      "brief": "<p>RSA, the encryption behind much of the internet, rests on a bet: multiplying two huge prime numbers is easy, but splitting the product back into those primes is not. Nobody has proved that splitting is hard. Whether a fast method exists is an open question.</p><p>The latest news is a rumor, not a result. On 24 November Scott Aaronson wrote that he had heard \"many, many rumors\" that AI labs are \"sitting on Factoring in P\" (a fast method), added \"I don't know how much to credit this\", and later asked people to stop citing him as an authority for it. As of 14 December no lab, paper or factored RSA-2048 key has been published.</p><p>What has been published is smaller. On 19 September Stephen Weis factored RSA-896, the largest public record, using Claude to port existing factoring software to graphics cards; he writes that it \"does not impact the security of deployed RSA-2048 keys.\" And a Google research paper claims a provable factoring algorithm, a theoretical result that doesn't mention RSA.</p>",
      "brief_source": "Stephen Weis's RSA-896 post, Scott Aaronson's blog (24 and 27 Nov), the Google Research README (read 14 Dec 2026); docs/sources/cryptography.md",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": null,
        "why_hard": null,
        "approaches": [
          {
            "year": 2026,
            "who": "Stephen Weis, with Claude",
            "what": "Factors RSA-896, the largest public record, with the existing number field sieve on GPUs (19 September). No new algorithm."
          },
          {
            "year": 2026,
            "who": "Google Research (Cogentic, Gemini 4)",
            "what": "Claims a provable factoring algorithm, time L[1/3, 105]. Theoretical; no RSA impact claimed. Lean proof not yet released.",
            "claim": true
          },
          {
            "year": 2026,
            "who": "Scott Aaronson, relaying rumors",
            "what": "Rumors that labs have fast factoring (24 November). No lab, paper or factored key.",
            "claim": true
          }
        ],
        "approaches_text": "<p>No result so far changes the security of RSA-2048. The record RSA-896 used the existing method, faster hardware and AI-written GPU code. Its author notes that RSA-1024 keys \"are vulnerable to many actors with data center-level fleets of GPUs\", a statement about computing power, not a new break.</p><p>Aaronson's 27 November post says he has \"specific information that the labs will soon release a major breakthrough in theoretical cryptanalysis\", which \"will not lead to imminent danger for any currently deployed cryptosystems.\"</p>",
        "key_idea": null,
        "still_open": "<p>Whether any fast way to factor exists. And what Aaronson's promised \"breakthrough in theoretical cryptanalysis\" turns out to be.</p>",
        "people": "<p>Scott Aaronson (relayed the rumors, then asked not to be cited for them). Stephen Weis (RSA-896). The original RSA paper is by Rivest, Shamir and Adleman (not read here yet).</p>",
        "questions": [],
        "sources": [
          {
            "title": "Stephen A. Weis, RSA-896 (September 2026)",
            "url": "https://saweis.net/posts/rsa-896.html",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Scott Aaronson, comment #23 on \"I've been drinking wine in my kitchen\" (24 November 2026)",
            "url": "https://scottaaronson.blog/?p=10362",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Scott Aaronson, \"Every call\" (27 November 2026)",
            "url": "https://scottaaronson.blog/?p=10387",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Google Research, Unconditional Integer Factorization in Time L_N[1/3, O(1)] (README)",
            "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/README.md",
            "kind": "primary",
            "note": "read 14 Dec 2026; README only, paper not read"
          },
          {
            "title": "CoinDesk, Top cryptographers prepare for AI advances as rumors of encryption breakthroughs spread (29 November 2026)",
            "url": "https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption",
            "kind": "secondary"
          },
          {
            "title": "HackerNoon, Did AI Break RSA-2048? Here's What the Evidence Actually Says",
            "url": "https://hackernoon.com/did-ai-break-rsa-2048-heres-what-the-evidence-actually-says",
            "kind": "secondary"
          }
        ]
      }
    },
    {
      "id": "lattice-encryption",
      "subject": "cryptography",
      "title": "Lattice encryption (post-quantum)",
      "short": "Lattice encryption",
      "field": "Cryptography",
      "status": "open",
      "status_label": "Standards not broken (CIRG, 30 Nov)",
      "kind": "Attack algorithm",
      "announced": "November 2026",
      "claimants": "Anthropic (an internal research Claude model)",
      "solved_by": null,
      "year_posed": null,
      "trust": {
        "label": "unverified",
        "confirmed": false,
        "about": "Anthropic's lattice results; the review group assessed their impact, not their correctness"
      },
      "checked_here": null,
      "prerequisites": [
        "lattices",
        "public-key-cryptography"
      ],
      "related": [
        "factoring"
      ],
      "difficulty_to_understand": 4,
      "visual": "lattices",
      "brief": "<p>The encryption chosen to replace RSA, built to resist future quantum computers, rests on lattices: regular grids of points in hundreds of dimensions. NIST's standards for it are called ML-KEM and ML-DSA.</p><p>On 16 November Anthropic shared results on lattice cryptography, found by an internal Claude model, with a group of cryptographers. Anthropic says the results are asymptotic and the algorithms \"are not practical\" for ML-KEM and ML-DSA. The cryptographers' review group (CIRG) found that on those standards the attack \"requires vastly more computation than the best previously known attacks\", and recommends continuing the move to post-quantum cryptography.</p>",
      "brief_source": "Anthropic's lattices README and the CIRG statement of 30 Nov 2026 (read 14 Dec 2026); docs/sources/cryptography.md",
      "sections": {
        "plain": null,
        "formal": null,
        "why_matters": null,
        "why_hard": null,
        "approaches": [
          {
            "year": 2026,
            "who": "Anthropic (internal Claude model)",
            "what": "Shares lattice cryptanalysis results with cryptographers (16 November). Asymptotic; not practical for ML-KEM and ML-DSA.",
            "claim": true
          },
          {
            "year": 2026,
            "who": "Cryptography Incident Review Group (21 cryptographers)",
            "what": "Initial assessment: the attack needs vastly more computation than known attacks on the NIST standards (30 November)."
          },
          {
            "year": 2026,
            "who": "Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, Oracle",
            "what": "Joint statement urging faster migration to post-quantum cryptography (2 December)."
          }
        ],
        "approaches_text": null,
        "key_idea": null,
        "still_open": "<p>The papers themselves haven't been read here yet, only Anthropic's summary and the review group's assessment.</p>",
        "people": "<p>The review group's 21 members serve \"in a personal capacity\" and include Dan Boneh, Matthew Green, Nadia Heninger, Yael Tauman Kalai and Vinod Vaikuntanathan. It names no chair.</p>",
        "questions": [],
        "sources": [
          {
            "title": "Anthropic, formal-math: lattices (README)",
            "url": "https://github.com/anthropics/formal-math/blob/main/lattices/README.md",
            "kind": "primary",
            "note": "read 14 Dec 2026; README only, papers not read"
          },
          {
            "title": "Cryptography Incident Review Group, Initial Assessment of Anthropic's Findings on Lattice Cryptography (30 November 2026)",
            "url": "https://cirg.org/statements/1/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "Joint statement on post-quantum cryptography (2 December 2026)",
            "url": "https://openai.com/index/joint-statement-post-quantum-cryptography/",
            "kind": "primary",
            "note": "read 14 Dec 2026"
          },
          {
            "title": "PostQuantumSecurity, Did AI Break RSA? (3 December 2026)",
            "url": "https://www.postquantumsecurity.org/publications/anthropic_analysis.html",
            "kind": "secondary"
          }
        ]
      }
    }
  ],
  "topics": [
    {
      "id": "prime-numbers",
      "name": "Prime numbers",
      "blurb": "Whole numbers with no divisors but 1 and themselves: 2, 3, 5, 7, 11, …",
      "depends_on": []
    },
    {
      "id": "polynomials",
      "name": "Polynomials",
      "blurb": "Recipes built from adding, multiplying and whole-number powers, like 2x − 3x²y.",
      "depends_on": []
    },
    {
      "id": "functions",
      "name": "Functions and maps",
      "blurb": "Rules that turn inputs into outputs, including several numbers at once.",
      "depends_on": []
    },
    {
      "id": "linear-algebra",
      "name": "Linear algebra",
      "blurb": "Grids of numbers (matrices), how they multiply, and what a determinant measures.",
      "depends_on": []
    },
    {
      "id": "computational-complexity",
      "name": "Computational complexity",
      "blurb": "How the time an algorithm needs grows with the size of its input.",
      "depends_on": []
    },
    {
      "id": "derivatives",
      "name": "Derivatives",
      "blurb": "The rate a function changes; where it is flat.",
      "depends_on": [
        "functions"
      ]
    },
    {
      "id": "infinite-series",
      "name": "Infinite series",
      "blurb": "Adding up infinitely many terms, and when that makes sense.",
      "depends_on": [
        "functions"
      ]
    },
    {
      "id": "complex-numbers",
      "name": "Complex numbers",
      "blurb": "Numbers that are points on a flat map, with i × i = −1.",
      "depends_on": [
        "polynomials"
      ]
    },
    {
      "id": "modular-arithmetic",
      "name": "Modular arithmetic",
      "blurb": "Arithmetic with remainders, like a clock.",
      "depends_on": [
        "prime-numbers"
      ]
    },
    {
      "id": "multivariable-calculus",
      "name": "Multivariable calculus",
      "blurb": "Derivatives of functions of several numbers; stretch factors.",
      "depends_on": [
        "derivatives",
        "linear-algebra"
      ]
    },
    {
      "id": "topology",
      "name": "Topology",
      "blurb": "Properties of shapes that survive stretching: holes, loops, connectedness.",
      "depends_on": [
        "functions"
      ]
    },
    {
      "id": "complex-analysis",
      "name": "Complex analysis",
      "blurb": "Calculus with complex numbers; zeros of functions like zeta.",
      "depends_on": [
        "complex-numbers",
        "derivatives",
        "infinite-series"
      ]
    },
    {
      "id": "differential-equations",
      "name": "Differential equations",
      "blurb": "Equations that say how something changes from moment to moment.",
      "depends_on": [
        "derivatives"
      ]
    },
    {
      "id": "proof-assistants",
      "name": "Proof assistants (Lean)",
      "blurb": "Programs that check every step of a proof.",
      "depends_on": []
    },
    {
      "id": "analytic-number-theory",
      "name": "Analytic number theory",
      "blurb": "Using calculus and complex analysis to study the primes.",
      "depends_on": [
        "prime-numbers",
        "complex-analysis"
      ]
    },
    {
      "id": "elliptic-curves",
      "name": "Elliptic curves",
      "blurb": "Cubic curves like y² = x³ − 2 and the arithmetic of their points.",
      "depends_on": [
        "polynomials",
        "modular-arithmetic"
      ]
    },
    {
      "id": "manifolds",
      "name": "Manifolds",
      "blurb": "Shapes that look flat up close, in any number of dimensions.",
      "depends_on": [
        "topology",
        "multivariable-calculus"
      ]
    },
    {
      "id": "pdes",
      "name": "Partial differential equations",
      "blurb": "Differential equations in space and time, like fluid flow.",
      "depends_on": [
        "differential-equations",
        "multivariable-calculus"
      ]
    },
    {
      "id": "algebraic-geometry",
      "name": "Algebraic geometry",
      "blurb": "The shapes cut out by polynomial equations.",
      "depends_on": [
        "polynomials",
        "topology",
        "complex-numbers"
      ]
    },
    {
      "id": "quantum-field-theory",
      "name": "Quantum field theory",
      "blurb": "The physics of fields and particles, where Yang–Mills lives.",
      "depends_on": [
        "pdes",
        "linear-algebra"
      ]
    },
    {
      "id": "public-key-cryptography",
      "name": "Public-key cryptography",
      "blurb": "Locks anyone can close but only the key holder can open, like RSA.",
      "depends_on": [
        "modular-arithmetic",
        "prime-numbers"
      ]
    },
    {
      "id": "integer-factoring",
      "name": "Factoring algorithms",
      "blurb": "Ways to split a number into primes, from trial division to the number field sieve.",
      "depends_on": [
        "prime-numbers",
        "computational-complexity"
      ]
    },
    {
      "id": "lattices",
      "name": "Lattices",
      "blurb": "Regular grids of points in many dimensions, and the hard problem of finding short steps between them.",
      "depends_on": [
        "linear-algebra"
      ]
    }
  ]
};
