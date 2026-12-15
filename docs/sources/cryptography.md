# Cryptography: factoring, RSA and lattices — source dossier

Every fact the workspace states about these two problems, with where it comes from.
Retrieved 2026-12-14. **P** = primary (the author's own page, the paper, the official
statement). **S** = secondary (news coverage), used only to find primaries.

## Headline

As of 2026-12-14 no RSA-2048 or RSA-1024 key has been publicly factored, and no lab,
paper or method claiming an AI-based break of RSA has been published. The "AI broke
encryption" story is a rumor. The published AI-related results are smaller and are
listed below.

## Factoring and RSA

- **RSA-896, the largest public factoring record.** Stephen A. Weis,
  <https://saweis.net/posts/rsa-896.html>. **P**
  - "RSA-896 is a RSA challenge number I factored with Claude on September 19, 2026."
  - "Claude was used to port CADO-NFS to run on GPUs"; it "orchestrated running on a
    fleet of up to 2048 GPUs" over 10 days, "about 30 GPU-years of compute time at
    Anthropic."
  - The work did not meaningfully improve the runtime of the number field sieve (GNFS):
    the method is the existing one.
  - "It does not impact the security of deployed RSA-2048 keys."
  - "RSA-1024 keys are vulnerable to many actors with data center-level fleets of GPUs."
- **The rumor.** Scott Aaronson, comment #23 on "I've been drinking wine in my
  kitchen", 24 November 2026, <https://scottaaronson.blog/?p=10362>. **P**
  - "I've now heard many, many rumors that one or both labs are sitting on Factoring in P."
  - "I don't know how much to credit this."
  - Later note on the same comment: "Please stop citing me as an authority who claims
    that the labs are sitting on Factoring in P" and "a rumor is a rumor is a rumor."
- **Aaronson's follow-up.** "Every call", 27 November 2026,
  <https://scottaaronson.blog/?p=10387>. **P**
  - He has "specific information that the labs will soon release a major breakthrough in
    theoretical cryptanalysis", which "will not lead to imminent danger for any currently
    deployed cryptosystems."
- **A provable factoring algorithm.** Google Research, "Unconditional Integer
  Factorization in Time L_N[1/3, O(1)]", README,
  <https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/README.md>. **P**
  (README only; the paper and its Lean formalization were not read.)
  - An "unconditional, zero-error Las Vegas algorithm" with "worst-case expected time
    L_N[1/3, 105]".
  - The paper and Lean 4 formalization "were entirely obtained by Cogentic... using
    Gemini 4 as the base model"; the formalization "will be released in a companion
    submission."
  - It does not mention RSA or any cryptographic impact. "This is not an official Google
    product."
- **Coinbase.** Blog post of 28 November 2026 returned HTTP 403 and was not read. Quoted
  via CoinDesk: no "AI breakthrough that poses an immediate and practical threat". **S**

## Lattice encryption (post-quantum)

- **Anthropic's results.** README,
  <https://github.com/anthropics/formal-math/blob/main/lattices/README.md>. **P**
  (README only; the papers were not read.)
  - "The results were discovered by an internal research Claude model."
  - "The results are asymptotic, and the algorithms are not practical for the parameter
    sets of ML-KEM and ML-DSA."
- **The review group.** Cryptography Incident Review Group (CIRG), "Initial Assessment
  of Anthropic's Findings on Lattice Cryptography", 30 November 2026,
  <https://cirg.org/statements/1/>. **P**
  - "The CIRG is a group of cryptographers aiming to review and help navigate
    cryptanalytic advances." 21 members, serving "in a personal capacity", including Dan
    Boneh, Matthew Green, Nadia Heninger, Yael Tauman Kalai and Vinod Vaikuntanathan. No
    chair is named.
  - "On November 16th, Anthropic shared with several of us a collection of mathematical
    results about lattice cryptography."
  - Applied to "NIST's structured-lattice standards (currently ML-KEM and ML-DSA)",
    "Anthropic's attack algorithm requires vastly more computation than the best
    previously known attacks."
  - "We recommend continuing the transition to post-quantum cryptography."
  - It does not mention RSA or factoring.
- **Industry statement.** OpenAI and others, joint statement on post-quantum
  cryptography, 2 December 2026,
  <https://openai.com/index/joint-statement-post-quantum-cryptography/>. **P**
  - Supports "the guidance issued by the U.S. government" and urges organisations "to
    accelerate the migration as soon as possible." Signed by Amazon, Anthropic, Apple,
    Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle.
  - It does not mention RSA, AI breaks or the rumor.

## Secondary coverage used to find the above

- CoinDesk, 29 November 2026,
  <https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption>. **S**
- HackerNoon, "Did AI Break RSA-2048? Here's What the Evidence Actually Says",
  <https://hackernoon.com/did-ai-break-rsa-2048-heres-what-the-evidence-actually-says>. **S**
- PostQuantumSecurity, "Did AI Break RSA?", 3 December 2026,
  <https://www.postquantumsecurity.org/publications/anthropic_analysis.html>. **S** Its
  list of the joint statement's signatories is wrong (it omits Meta).

## Not yet read

- The original RSA paper (Rivest, Shamir and Adleman, 1977). The workspace's plain and
  formal sections for factoring stay unwritten until it is read.
- The Google factoring paper and the Anthropic lattice papers themselves (READMEs only).
- The U.S. government guidance (ONCD/NSA/CISA, 2 December 2026) cited by the joint
  statement.
