globalThis.NEWS = {
  "checkedThrough": "2026-12-14",
  "cards": [
    {
      "id": "2026-07-cycle-double-cover",
      "announced": "2026-07-16",
      "title": "Cycle double cover conjecture",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "OpenAI claims a proof that every network with no \"bridge\" (an edge whose removal splits it in two) has a set of loops that together use every edge exactly twice. Jim Geelen and Sang-il Oum have each written the argument up more accessibly, but neither says it was independently checked.",
      "sources": [
        {
          "title": "OpenAI, proof of the cycle double cover conjecture (PDF)",
          "url": "https://cdn.openai.com/pdf/04d1d1e4-bc75-476a-97cf-49055cd98d31/cdc_proof.pdf"
        },
        {
          "title": "Jim Geelen, notes on the proof (arXiv)",
          "url": "https://arxiv.org/abs/2607.15399v1"
        },
        {
          "title": "Sang-il Oum, exposition of the proof (arXiv)",
          "url": "https://arxiv.org/abs/2607.16356"
        }
      ]
    },
    {
      "id": "2026-07-jacobian-dimension-3",
      "announced": "2026-07-20",
      "title": "Jacobian conjecture counterexample (dimension ≥ 3)",
      "claimants": [
        "Levent Alpöge"
      ],
      "aiSystem": "Claude Fable 5",
      "claimType": "counterexample",
      "label": "computer-checked",
      "summary": "Alpöge, crediting Akhil Mathew and Claude, published a map of three numbers to three numbers that stretches every tiny box by the same amount everywhere, yet sends three different points to one spot. So the 1939 guess fails in dimension 3 and up; the two-dimensional case is still open. Isabelle and two Lean formalizations check it, and so does this workspace's own verifier.",
      "sources": [
        {
          "title": "Levent Alpöge, the announcement on X (20 July 2026)",
          "url": "https://x.com/__alpoge__/status/2079028340955197566"
        },
        {
          "title": "Formal Verification of an Explicit Counterexample to the Jacobian Conjecture (Isabelle AFP)",
          "url": "https://isa-afp.org/entries/Jacobian_Counterexample.html"
        }
      ]
    },
    {
      "id": "2026-08-crouzeix",
      "announced": "2026-08-04",
      "title": "Crouzeix's conjecture",
      "claimants": [
        "Emiel Lorist",
        "Felix Schwenninger"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "Lorist and Schwenninger posted a 7-page proof of Crouzeix's conjecture, a bound on how large a polynomial of a matrix can get, with a declaration of AI use. Wikipedia reports an earlier AI-assisted proof by Shanmu Jin (27 July) that reviewers found correct; that preprint couldn't be read here.",
      "sources": [
        {
          "title": "Lorist and Schwenninger, a proof of Crouzeix's conjecture (arXiv)",
          "url": "https://arxiv.org/abs/2608.03841"
        },
        {
          "title": "Shanmu Jin, preprint (not read here)",
          "url": "https://doi.org/10.20944/preprints202607.1919.v1"
        },
        {
          "title": "List of mathematical discoveries made with artificial intelligence (Wikipedia, secondary)",
          "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence"
        }
      ]
    },
    {
      "id": "2026-08-openai-ten-advances",
      "announced": "2026-08-01",
      "title": "OpenAI's ten advances, including non-sofic groups",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": "Astra (internal version)",
      "claimType": "other",
      "label": "unverified",
      "summary": "OpenAI posted ten results from an internal version of its next model, among them a construction of \"non-sofic\" groups (groups that can't be approximated by finite shuffles) and hardness results for the closest vector problem in lattices. Each comes with a Lean certificate, but an independent audit says it couldn't reconstruct all ten, and a specialist asked for major revision of one.",
      "sources": [
        {
          "title": "OpenAI, Ten advances in mathematics (1 August 2026)",
          "url": "https://openai.com/index/ten-advances-in-mathematics"
        },
        {
          "title": "openai/ten-proofs: the Lean formalizations",
          "url": "https://github.com/openai/ten-proofs"
        },
        {
          "title": "Sienicki and Sienicki, an audit of the ten proofs (arXiv)",
          "url": "https://arxiv.org/abs/2608.14673"
        }
      ]
    },
    {
      "id": "2026-08-sendov",
      "announced": "2026-08-03",
      "title": "Sendov's conjecture",
      "claimants": [
        "Lech Mazur"
      ],
      "aiSystem": "GPT-5.6 Pro",
      "claimType": "proof",
      "label": "computer-checked",
      "summary": "Mazur, working with GPT-5.6 Pro, published a proof that if all of a polynomial's roots lie inside or on a circle of radius 1, each root has a flat spot within distance 1. It had been known for up to 8 roots. Terence Tao digested the argument, and Lean formalizations check the exact statement.",
      "sources": [
        {
          "title": "Lech Mazur, A Computer-Assisted Proof of Sendov's Conjecture (5 August 2026)",
          "url": "https://www.proofatlas.ai/papers/sendov-conjecture/SENDOV_CONJECTURE_PROOF_AUGUST_5_2026.pdf"
        },
        {
          "title": "Terence Tao, A digestion of the proof of Sendov's conjecture",
          "url": "https://terrytao.wordpress.com/2026/08/12/a-digestion-of-the-proof-of-sendovs-conjecture/"
        },
        {
          "title": "teorth/sendov: Lean formalization",
          "url": "https://github.com/teorth/sendov"
        }
      ]
    },
    {
      "id": "2026-08-zeta-zeros-two-thirds",
      "announced": "2026-08-10",
      "title": "Two-thirds of the zeta zeros lie on the critical line",
      "claimants": [
        "Anthropic",
        "Jarred Sumner"
      ],
      "aiSystem": "Claude (unreleased research version)",
      "claimType": "proof",
      "label": "computer-checked",
      "summary": "Anthropic says an unreleased Claude model raised the proven share of zeta-function zeros that obey the Riemann hypothesis from 41.6% to 67.2%, with a Lean proof; Brian Conrey and Dan Goldston examined the paper. Youness Lamzouri later gave his own simpler argument for more than 67.25%. Anthropic says it doesn't expect these techniques to reach the full hypothesis.",
      "sources": [
        {
          "title": "Anthropic, Claude and the zeros of the Riemann zeta function (10 August 2026)",
          "url": "https://www.anthropic.com/research/riemann-zeta"
        },
        {
          "title": "Youness Lamzouri, a simplified proof (arXiv)",
          "url": "https://arxiv.org/abs/2609.02882"
        }
      ]
    },
    {
      "id": "2026-08-hadamard-668",
      "announced": "2026-08-12",
      "title": "Hadamard matrices up to size 2000, including 668",
      "claimants": [
        "Levent Alpöge",
        "Philippe Voinov",
        "Saul Reynolds-Haertle"
      ],
      "aiSystem": "Claude (internal Anthropic model)",
      "claimType": "construction",
      "label": "unverified",
      "summary": "A Hadamard matrix is a square grid of +1s and −1s whose rows are all at right angles; whether one exists for every size divisible by 4 is open, and 668 was the smallest unknown size. A team crediting Claude reports constructions for every previously unknown size up to 2000, including 668. Epoch AI has provisionally credited it to AI, pending further reports.",
      "sources": [
        {
          "title": "Epoch AI, FrontierMath open problem: Hadamard matrices",
          "url": "https://epoch.ai/frontiermath/open-problems/hadamard"
        },
        {
          "title": "List of mathematical discoveries made with artificial intelligence (Wikipedia, secondary)",
          "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence"
        }
      ]
    },
    {
      "id": "2026-08-elliptic-rank-31",
      "announced": "2026-08-20",
      "title": "Elliptic curves of rank at least 30 and 31",
      "claimants": [
        "Levent Alpöge",
        "Ava Howell"
      ],
      "aiSystem": "Claude",
      "claimType": "construction",
      "label": "unverified",
      "summary": "Alpöge and Howell, with Claude, posted elliptic curves with at least 30 and at least 31 independent points of infinite order, the highest ranks known, listing every witness point. That the ranks are exactly 30 and 31 relies on two unproved conjectures (BSD and the generalized Riemann hypothesis).",
      "sources": [
        {
          "title": "Elliptic curve rank records: curve 273 (rank ≥ 30)",
          "url": "https://elliptic-rank.icarm.cloud/curve/273"
        },
        {
          "title": "Elliptic curve rank records: curve 302 (rank ≥ 31)",
          "url": "https://elliptic-rank.icarm.cloud/curve/302"
        }
      ]
    },
    {
      "id": "2026-08-six-sphere",
      "announced": "2026-08-24",
      "title": "A complex structure on the 6-sphere (Hopf problem)",
      "claimants": [
        "Levent Alpöge"
      ],
      "aiSystem": "Claude",
      "claimType": "construction",
      "label": "unverified",
      "summary": "Alpöge posted a manuscript produced by Claude claiming the six-dimensional sphere can be given the structure of a complex manifold, an old question of Hopf. Philip Engel has written a self-contained account of the construction and a Lean formalization has been posted, but no independent review is stated.",
      "sources": [
        {
          "title": "Levent Alpöge, the 6-sphere manuscript (PDF)",
          "url": "https://alpo.ge/s6.pdf"
        },
        {
          "title": "Philip Engel, a self-contained account (arXiv)",
          "url": "https://arxiv.org/abs/2609.38442"
        },
        {
          "title": "plby/HopfProblem: Lean formalization",
          "url": "https://github.com/plby/HopfProblem"
        }
      ]
    },
    {
      "id": "2026-08-erdos-4-prime-free-gaps",
      "announced": "2026-08-25",
      "title": "Longer stretches without primes (Erdős Problem 4)",
      "claimants": [
        "Alexander Wang"
      ],
      "aiSystem": "GPT-5.6 Sol",
      "claimType": "proof",
      "label": "unverified",
      "summary": "A paper credited to GPT-5.6 Sol gives a new construction for long runs of whole numbers containing no primes, improving how long the gaps between primes are known to get. A Lean formalization by Boris Alexeev covers its two main statements, but its completeness wasn't checked here and no outside review is stated.",
      "sources": [
        {
          "title": "A Tilted Residue-Class Construction for Long Prime-Free Intervals (PDF)",
          "url": "https://raw.githubusercontent.com/DottedCalculator/ai-math/main/Erdos_4_GPT_5.6_Sol.pdf"
        },
        {
          "title": "Lean formalization, Erdos4Tilted.lean",
          "url": "https://github.com/plby/lean-proofs/blob/main/src/latest/ErdosProblems/Erdos4Tilted.lean"
        },
        {
          "title": "List of mathematical discoveries made with artificial intelligence (Wikipedia, secondary)",
          "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence"
        }
      ]
    },
    {
      "id": "2026-08-dying-percolation",
      "announced": "2026-08-28",
      "title": "No infinite cluster at the critical point of percolation",
      "claimants": [
        "Justin Leder"
      ],
      "aiSystem": "Claude",
      "claimType": "proof",
      "label": "computer-checked",
      "summary": "Leder, directing Claude, claims that when the edges of a grid are randomly kept or deleted, there is no infinite connected cluster exactly at the critical probability, in every dimension from 2 up; dimensions 3 to 10 were open. The Lean proof is kernel-checked, but the README says no human mathematician has refereed it.",
      "sources": [
        {
          "title": "anthropics/formal-math: percolation (README)",
          "url": "https://github.com/anthropics/formal-math/blob/795efb86f191735c5481675763537cfb4ff37e55/percolation/README.md"
        }
      ]
    },
    {
      "id": "2026-09-flt-lean",
      "announced": "2026-09-04",
      "title": "Fermat's Last Theorem fully checked in Lean",
      "claimants": [
        "Anthropic",
        "Tianyi Peng"
      ],
      "aiSystem": "Claude",
      "claimType": "other",
      "label": "computer-checked",
      "summary": "Anthropic released the first complete computer-checked proof of Fermat's Last Theorem, written largely autonomously by Claude over 11 days and following a simplified version of Wiles's proof. Kevin Buzzard compiled it and reports that \"it checks out\". It is a new check of a known theorem, not new mathematics.",
      "sources": [
        {
          "title": "Anthropic, Formalizing Fermat's Last Theorem (4 September 2026)",
          "url": "https://www.anthropic.com/research/formalizing-fermats-last-theorem"
        },
        {
          "title": "Kevin Buzzard, FLT: Anthropic has beaten me to it",
          "url": "https://xenaproject.wordpress.com/2026/09/04/flt-anthropic-has-beaten-me-to-it"
        }
      ]
    },
    {
      "id": "2026-09-kothe",
      "announced": "2026-09-07",
      "title": "Counterexample to Köthe's conjecture",
      "claimants": [
        "Tom Adamczewski",
        "Bernhard Böhmler",
        "Rene Marczinzik"
      ],
      "aiSystem": "GPT-6 Astra (pre-release)",
      "claimType": "counterexample",
      "label": "unverified",
      "summary": "A pre-release GPT-6 Astra, in an Epoch AI evaluation, found a counterexample to Köthe's conjecture, a long-open question about rings, and the paper constructs it. A Lean proof checks a matrix form of the statement, but the step from there to Köthe's original wording isn't formalized and no outside review is stated.",
      "sources": [
        {
          "title": "Adamczewski, Böhmler and Marczinzik, a counterexample to Köthe's conjecture (arXiv)",
          "url": "https://arxiv.org/abs/2609.07996v1"
        },
        {
          "title": "tadamcz/koethe: Lean formalization",
          "url": "https://github.com/tadamcz/koethe"
        }
      ]
    },
    {
      "id": "2026-09-epoch-astra-batch",
      "announced": "2026-09-10",
      "title": "Four more results from Epoch AI's GPT-6 Astra evaluation",
      "claimants": [
        "Tom Adamczewski",
        "William F. Klostermeyer"
      ],
      "aiSystem": "GPT-6 Astra (pre-release)",
      "claimType": "other",
      "label": "unverified",
      "summary": "Lean proofs written by a pre-release GPT-6 Astra give a counterexample to the Ibragimov–Iosifescu conjecture (the repository calls it a \"candidate\"), refute the n = 4 case of the strong n-conjecture, and settle the Dittert conjecture; with Klostermeyer, a 243-vertex graph disproves the Gamma–Theta conjecture for eternal domination. None has had outside review, and the Dittert repository notes earlier claims by others.",
      "sources": [
        {
          "title": "tadamcz/phi-mixing-clt",
          "url": "https://github.com/tadamcz/phi-mixing-clt"
        },
        {
          "title": "tadamcz/n-conjecture-strong",
          "url": "https://github.com/tadamcz/n-conjecture-strong"
        },
        {
          "title": "tadamcz/dittert",
          "url": "https://github.com/tadamcz/dittert"
        },
        {
          "title": "Adamczewski and Klostermeyer, eternal domination (arXiv)",
          "url": "https://arxiv.org/abs/2609.11500v1"
        }
      ]
    },
    {
      "id": "2026-09-navier-stokes-forced",
      "announced": "2026-09-08",
      "title": "Navier–Stokes blow-up claim (forced version)",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "OpenAI claims a fluid that starts still, is pushed by a smooth outside force for a limited time, and reaches infinite speed in finite time, which would answer the forced statements (C and D) of the Millennium problem. It is unverified, its priority is disputed, and the unforced statements are untouched by it.",
      "sources": [
        {
          "title": "OpenAI, Finite Time Blowup for Navier–Stokes (8 September 2026)",
          "url": "https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf"
        },
        {
          "title": "Clay Mathematics Institute, statement of 11 September 2026",
          "url": "https://www.claymath.org/news/navier-stokes-announcement"
        }
      ]
    },
    {
      "id": "2026-09-rsa-896",
      "announced": "2026-09-19",
      "title": "RSA-896 factored, the largest public record",
      "claimants": [
        "Stephen A. Weis"
      ],
      "aiSystem": "Claude",
      "claimType": "other",
      "label": "unverified",
      "summary": "Weis factored the 270-digit RSA-896 challenge number, using Claude to port existing factoring software to graphics cards and run it for about 30 GPU-years. The method is not new, and he writes that it \"does not impact the security of deployed RSA-2048 keys.\"",
      "sources": [
        {
          "title": "Stephen A. Weis, RSA-896",
          "url": "https://saweis.net/posts/rsa-896.html"
        }
      ]
    },
    {
      "id": "2026-10-3sum-apsp",
      "announced": "2026-10-05",
      "title": "Faster algorithms for 3SUM and all-pairs shortest paths",
      "claimants": [
        "Josh Alman",
        "Virginia Vassilevska Williams"
      ],
      "aiSystem": null,
      "claimType": "other",
      "label": "unverified",
      "summary": "Alman and Vassilevska Williams give an algorithm for 3SUM (do three numbers in a list add to zero?) faster than n² time and one for shortest paths between all pairs of points faster than n³, refuting two widely used hardness hypotheses. Anthropic hosts a Lean formalization of the headline claims, and Wikipedia reports an unreleased Claude model found the result; no outside review is stated.",
      "sources": [
        {
          "title": "Alman and Vassilevska Williams (arXiv)",
          "url": "https://arxiv.org/abs/2610.06783"
        },
        {
          "title": "anthropics/formal-math: 3sum-apsp",
          "url": "https://github.com/anthropics/formal-math/tree/main/3sum-apsp"
        },
        {
          "title": "List of mathematical discoveries made with artificial intelligence (Wikipedia, secondary)",
          "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence"
        }
      ]
    },
    {
      "id": "2026-10-local-smoothing",
      "announced": "2026-10-26",
      "title": "Local smoothing conjecture claim",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "OpenAI says its models produced a proof of the local smoothing conjecture for waves in every dimension, which would also answer the Kakeya and Stein restriction conjectures, and links a Lean proof. OpenAI calls the manuscripts \"raw research data\", and no independent check is stated.",
      "sources": [
        {
          "title": "OpenAI, Building scientific understanding with academic communities (26 October 2026)",
          "url": "https://openai.com/index/building-scientific-understanding-with-academic-communities"
        }
      ]
    },
    {
      "id": "2026-10-exponential-time-hypothesis",
      "announced": "2026-10-26",
      "title": "Exponential Time Hypothesis claimed false",
      "claimants": [
        "OpenAI",
        "Anthropic"
      ],
      "aiSystem": null,
      "claimType": "counterexample",
      "label": "unverified",
      "summary": "OpenAI and Anthropic separately claim algorithms that solve 3-SAT, a basic logic puzzle, in less than exponential time, which would refute the Exponential Time Hypothesis behind many hardness results. Both have Lean formalizations; a group led by Russell Impagliazzo, Ramamohan Paturi and Ryan Williams will review OpenAI's result. Anthropic notes the result is purely asymptotic and says nothing about solving puzzles in practice.",
      "sources": [
        {
          "title": "OpenAI, Building scientific understanding with academic communities (26 October 2026)",
          "url": "https://openai.com/index/building-scientific-understanding-with-academic-communities"
        },
        {
          "title": "anthropics/formal-math: eth",
          "url": "https://github.com/anthropics/formal-math/tree/16a5ce41304fcdaea4e0be7c132e1c361dc26da5/eth"
        }
      ]
    },
    {
      "id": "2026-10-yang-mills-existence",
      "announced": "2026-10-26",
      "title": "Existence of quantum Yang–Mills theory (not the mass gap)",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "OpenAI announced a rigorous existence proof for certain interacting quantum field theories, including pure Yang–Mills, with a Lean formalization, overseen by a physics group led by David Gross. The Lean repository explicitly leaves out the mass gap, so that half of the Millennium problem is untouched.",
      "sources": [
        {
          "title": "OpenAI, Building scientific understanding with academic communities (26 October 2026)",
          "url": "https://openai.com/index/building-scientific-understanding-with-academic-communities"
        },
        {
          "title": "yang-mills-group/OpenAI-YM-20261028: Lean formalization",
          "url": "https://github.com/yang-mills-group/OpenAI-YM-20261028"
        }
      ]
    },
    {
      "id": "2026-11-aaronson-ambainis",
      "announced": "2026-11-06",
      "title": "Aaronson–Ambainis conjecture",
      "claimants": [
        "David Turturean"
      ],
      "aiSystem": "non-public Anthropic model",
      "claimType": "proof",
      "label": "computer-checked",
      "summary": "Turturean, using a research system from Physical Superintelligence with a non-public Anthropic model, posted a proof of the Aaronson–Ambainis conjecture, which bears on when quantum computers can greatly outpace ordinary ones. Lean accepted the formalization and a Stanford team has written an exposition, but there is no peer review yet.",
      "sources": [
        {
          "title": "David Turturean, a proof of the Aaronson–Ambainis conjecture (arXiv)",
          "url": "https://arxiv.org/abs/2611.09773v1"
        },
        {
          "title": "Blanc, Docter, Strassle and Tan, an exposition (arXiv)",
          "url": "https://arxiv.org/abs/2611.11626v1"
        },
        {
          "title": "Physical Superintelligence, Aaronson–Ambainis",
          "url": "https://psi.inc/research/aaronson-ambainis"
        }
      ]
    },
    {
      "id": "2026-11-navier-stokes-alpoge-buckmaster",
      "announced": "2026-11-20",
      "title": "Navier–Stokes blow-up claim by Alpöge and Buckmaster (forced or unforced not confirmed here)",
      "claimants": [
        "Levent Alpöge",
        "Tristan Buckmaster"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "Alpöge and Buckmaster posted a 79-page paper, \"Finite-time blow-up for the Navier–Stokes equations\", with a Lean formalization. Press reports call it the unforced case the Millennium Prize asks about, but that couldn't be confirmed from the readable sources, and part of the argument rests on a computer certificate not in the repository. Clay has not commented on it.",
      "sources": [
        {
          "title": "tristanbuckmaster/navier-stokes: paper and Lean formalization",
          "url": "https://github.com/tristanbuckmaster/navier-stokes"
        },
        {
          "title": "List of mathematical discoveries made with artificial intelligence (Wikipedia, secondary)",
          "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence"
        }
      ]
    },
    {
      "id": "2026-11-riemann-hypothesis",
      "announced": "2026-11-20",
      "title": "Riemann hypothesis: Lean proof certified",
      "claimants": [
        "Levent Alpöge"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "computer-checked",
      "summary": "Alpöge announced a proof of the Riemann hypothesis, and of the generalized version for Dirichlet L-functions, as a Lean formalization. The Lean FRO and Mathlib Initiative certified the statement and proof, and Andrew Sutherland (MIT) re-ran the checks. Clay says a human understanding of the proof is still ahead and has not awarded the prize.",
      "sources": [
        {
          "title": "Lean FRO and Mathlib Initiative, Lean verification of the Riemann Hypothesis (21 November 2026)",
          "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/"
        },
        {
          "title": "Andrew Sutherland, checks of the GRH formalization (MIT)",
          "url": "https://math.mit.edu/~drew/grh/"
        },
        {
          "title": "Clay Mathematics Institute, Millennium Prize Problems update (4 December 2026)",
          "url": "https://www.claymath.org/news/millennium-prize-problems-update/"
        }
      ]
    },
    {
      "id": "2026-11-vc-dimension-visibility",
      "announced": "2026-11-24",
      "title": "Visibility in polygons: VC-dimension is six",
      "claimants": [
        "Dror Aiger",
        "Sariel Har-Peled"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "computer-checked",
      "summary": "Aiger and Har-Peled show no simple polygon can \"shatter\" seven targets by visibility, so the maximum VC-dimension here is six, down from a bound of 14; they say the upper-bound proof was derived using AI. The 74 cases are excluded by checkable SAT certificates, and a Lean proof covers an earlier version of the case analysis.",
      "sources": [
        {
          "title": "Aiger and Har-Peled (arXiv)",
          "url": "https://arxiv.org/abs/2611.31760"
        },
        {
          "title": "sarielhp/vc_vis_6: certificates and Lean",
          "url": "https://github.com/sarielhp/vc_vis_6"
        }
      ]
    },
    {
      "id": "2026-11-polynomial-hirsch",
      "announced": "2026-11-24",
      "title": "Polynomial Hirsch conjecture disproof claim",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "counterexample",
      "label": "unverified",
      "summary": "OpenAI's changelog says a new paper \"disproves the polynomial Hirsch conjecture for bounded simple rational polytopes\": the paths along the edges of such shapes can grow faster than any polynomial. The paper itself wasn't readable here, and OpenAI says not all of its results have Lean formalizations.",
      "sources": [
        {
          "title": "OpenAI, Superpolynomial graph diameter of simple polytopes (paper)",
          "url": "https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf"
        },
        {
          "title": "openai/math: history",
          "url": "https://github.com/openai/math/blob/main/history.md"
        }
      ]
    },
    {
      "id": "2026-11-matrix-multiplication-9-4",
      "announced": "2026-11-24",
      "title": "Matrix multiplication exponent claimed to be exactly 9/4",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "OpenAI claims the exponent of matrix multiplication (how the cost of multiplying n-by-n grids of numbers grows with n) is exactly 9/4 over every field, adding a matching lower bound to an upper bound of 9/4 it posted in October. Amir Shpilka has written a self-contained account of the upper bound; the lower bound's Lean proof covers only circuits without division, narrower than the paper's claim.",
      "sources": [
        {
          "title": "OpenAI, The matrix multiplication exponent is nine fourths (24 November 2026)",
          "url": "https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026"
        },
        {
          "title": "Amir Shpilka, exposition of the 9/4 upper bound (ECCC)",
          "url": "https://eccc.weizmann.ac.il/report/2026/281"
        }
      ]
    },
    {
      "id": "2026-11-factoring-algorithm",
      "announced": "2026-11-25",
      "title": "A provable factoring algorithm (theory, not RSA)",
      "claimants": [
        "Google Research"
      ],
      "aiSystem": "Gemini 4",
      "claimType": "other",
      "label": "unverified",
      "summary": "A Google research paper, obtained by its Cogentic system on Gemini 4, claims a factoring algorithm whose running time is guaranteed without relying on unproved assumptions, a theoretical result. It doesn't mention RSA, and its Lean formalization is yet to be released.",
      "sources": [
        {
          "title": "Google Research, Unconditional Integer Factorization in Time L_N[1/3, O(1)] (README)",
          "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/README.md"
        },
        {
          "title": "List of mathematical discoveries made with artificial intelligence (Wikipedia, secondary)",
          "url": "https://en.wikipedia.org/wiki/List_of_mathematical_discoveries_by_artificial_intelligence"
        }
      ]
    },
    {
      "id": "2026-12-lattice-quantum-algorithms",
      "announced": "2026-12-01",
      "title": "Quantum algorithms for lattices (not practical against new encryption)",
      "claimants": [
        "Anthropic"
      ],
      "aiSystem": "Claude (internal research model)",
      "claimType": "other",
      "label": "computer-checked",
      "summary": "Anthropic released papers, found by an internal Claude model, giving quasi-polynomial quantum algorithms for problems on integral and module lattices, the math behind new post-quantum encryption. Anthropic says they are asymptotic and \"not practical\" for the ML-KEM and ML-DSA standards, and a review group of 21 cryptographers found the attack needs vastly more computation than known attacks on them.",
      "sources": [
        {
          "title": "anthropics/formal-math: lattices (README)",
          "url": "https://github.com/anthropics/formal-math/blob/main/lattices/README.md"
        },
        {
          "title": "Cryptography Incident Review Group, initial assessment (30 November 2026)",
          "url": "https://cirg.org/statements/1/"
        }
      ]
    },
    {
      "id": "2026-12-invariant-subspace",
      "announced": "2026-12-02",
      "title": "Invariant subspace problem counterexample claim (on ℓ²)",
      "claimants": [
        "Anthropic"
      ],
      "aiSystem": "Claude (internal research model)",
      "claimType": "counterexample",
      "label": "unverified",
      "summary": "Anthropic posted a paper by Claude claiming an operator on the infinite-dimensional space ℓ² that leaves no smaller closed space invariant, a negative answer to a famous question in analysis. There is a Lean proof, but the README notes that no machine checks the Lean statement matches the paper, and only Anthropic researchers have read the argument.",
      "sources": [
        {
          "title": "anthropics/formal-math: isp-hilbert-spaces",
          "url": "https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces"
        }
      ]
    },
    {
      "id": "2026-12-cohen-lenstra",
      "announced": "2026-12-03",
      "title": "Cohen–Lenstra: 5-torsion in imaginary quadratic fields",
      "claimants": [
        "Carlo Pagano",
        "Google DeepMind"
      ],
      "aiSystem": "Gemini 4 (internal)",
      "claimType": "proof",
      "label": "computer-checked",
      "summary": "Google DeepMind's Cogentic system, working with Carlo Pagano, proved that the average size of the 5-torsion in class groups of imaginary quadratic fields is 2, a case of the Cohen–Lenstra predictions, and that the second moment of 3-torsion is bounded. Lean formalizations cover the main theorems (the second for imaginary fields only); no outside review is stated.",
      "sources": [
        {
          "title": "google-deepmind/superhuman: Cohen–Lenstra (README)",
          "url": "https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/README.md"
        }
      ]
    },
    {
      "id": "2026-12-smooth-4d-poincare",
      "announced": "2026-12-04",
      "title": "Smooth 4-dimensional Poincaré conjecture disproof claim",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "counterexample",
      "label": "unverified",
      "summary": "OpenAI claims constructions of \"exotic\" four-dimensional spheres, shapes that match the ordinary 4-sphere to a topologist but can't be smoothly reshaped into it, which would make the smooth 4-D Poincaré conjecture false. A Lean formalization of that exists, though it argues differently from the papers, and independent expert checking is pending.",
      "sources": [
        {
          "title": "openai/math: history (4 December 2026)",
          "url": "https://github.com/openai/math/blob/main/history.md"
        },
        {
          "title": "openai/math: Lean note 381",
          "url": "https://github.com/openai/math/blob/main/lean/docs/381.md"
        }
      ]
    },
    {
      "id": "2026-12-schanuel",
      "announced": "2026-12-12",
      "title": "Schanuel's conjecture claim",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "OpenAI claims a proof of Schanuel's conjecture, a sweeping statement about numbers built from exponentials. Andrew Sutherland (MIT) reports that all of OpenAI's Lean challenge checks pass so far, with the full replay still running, and notes this doesn't settle whether the statements say what the papers claim.",
      "sources": [
        {
          "title": "OpenAI, Schanuel's conjecture (11 December 2026 edition)",
          "url": "https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026"
        },
        {
          "title": "Andrew Sutherland, checks of the Schanuel formalization (MIT)",
          "url": "https://math.mit.edu/~drew/schanuel/"
        }
      ]
    },
    {
      "id": "2026-12-abc-bound",
      "announced": "2026-12-12",
      "title": "abc conjecture: an explicit bound claimed",
      "claimants": [
        "OpenAI"
      ],
      "aiSystem": null,
      "claimType": "proof",
      "label": "unverified",
      "summary": "OpenAI posted manuscripts giving an explicit bound in the abc conjecture, which compares c in a + b = c with the primes dividing a, b and c. The folder description also mentions an argument for the full conjecture, while OpenAI's own changelog mentions only the bound; no Lean formalization or outside review is stated.",
      "sources": [
        {
          "title": "OpenAI, The abc conjecture (11 December 2026 edition)",
          "url": "https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026"
        },
        {
          "title": "openai/math: history",
          "url": "https://github.com/openai/math/blob/main/history.md"
        }
      ]
    }
  ]
};
