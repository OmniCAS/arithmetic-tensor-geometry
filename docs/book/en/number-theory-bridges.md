# Four Number-Theory Families & Concurrent Routes

Across December 12–14, 2026, OpenAI's repository applied Arithmetic Tensor Geometry to four major number-theory families (16 preprints in total). During the same week, Levent Alpöge and an anonymous colleague, working with Claude along a traditional arithmetic-geometry route, submitted a separate, very large Lean formalization covering some of the same conjectures.

## The Four ATG Number-Theory Families

| Family | Date | Papers | Claimed Theorems | Role of ATG |
|---|---|---|---|---|
| **Family 382** (Transcendence & Periods) | 2026-12-12 | 8 | Complex & $p$-adic Schanuel (hence algebraic independence of $e, \pi$ and four exponentials), joint independence of $\pi, ζ(3), ζ(5), \dots$, Zagier MZV dimensions, Leopoldt & Gross–Kuz'min, Mumford–Tate for abelian varieties | Core ATG + adelic Hodge-filtration comparison + period monodromy to rule out unexpected algebraic relations. |
| **Family 383** (Diophantine Problems) | 2026-12-12 | 3 | Effective $abc$ ($c \le \max\{\mathrm{tow}_6(10^{15}N), \mathrm{rad}(abc)^{1+ε}\}$ with $N = 1 + \lceil 1/ε \rceil$; the least constant $K_ε$ is computable for rational $ε$), number-field $abc$, effective truncated Vojta & strong Bombieri–Lang, effective Zilber–Pink | Encodes coprime triples and boundary contact orders into multi-prime congruence tensors bounded via spectral comparison. |
| **Family 384** (Zeta Functions) | 2026-12-12 | 1 | Extended Riemann Hypothesis (ERH) for Dedekind $ζ_K(s)$ over every number field (yielding RH, GRH for primitive Dirichlet characters, finite-order Hecke & Artin $L$-functions) | **Tensor Stepanov–Bombieri**: modeled on the multiplicity method for curves over finite fields, with a weighted count of primes and a tensor in place of a single determinant to give each prime high multiplicity (the auxiliary prime $q$, $b^m \equiv b \pmod{q}$ and related details come from the body of the paper and are not yet checked line by line). |
| **Family 385** (Perfect Powers & Beal) | 2026-12-14 | 4 | Beal's conjecture ($x^i + y^j = z^k, i,j,k \ge 3 \implies \gcd(x,y,z) > 1$), new FLT proof (6-line Lean deduction), positive Nagell–Ljunggren, signed rational Catalan, Erdős–Mollin–Walsh (EMW) conjecture | Bypasses the six-fold tower of effective $abc$ via simultaneous adelic comparison + Fontaine $A_{\mathrm{inf}}$ height bounds + degree 6 & 12 covers ($U^6 = 1$) + Eisenstein factorization, reaching $M < 2^{57}$. |

```figure
fig-four-families
```

## Why Effective abc Alone Does Not Close Beal

Following Darmon and Granville, applying Family 383's effective $abc$ bound at $ε = 1/42$ to a primitive solution of hyperbolic signature ($1/i + 1/j + 1/k < 1$) yields a uniform bound of $\mathrm{tow}_6(43 \cdot 10^{15})$ — astronomically beyond exhaustive search. Family 385 therefore develops a degree-independent absolute spectral height inequality with small explicit constants: with at least two $4$-full terms (away from the prime 3) it gives $M < 2^{57}$, within reach of exhaustive search; the remaining two-cube case is handled over the Eisenstein integers $\mathbb{Z}[ζ_3]$ (primitive sums of $4$-full terms satisfy $M < 2^{55}$, hence $k \le 38$). The paper states that its proof is independent of the $abc$ estimate above; and per `lean/docs/385.md` in `openai/math`, the Lean proof of Beal follows yet another path than the paper.

```figure
fig-fermat-signatures
```

## Concurrent Control Experiment: OpenAI ATG vs. Alpöge–Claude

On December 7, 2026, Levent Alpöge published 41 statements-only Lean files (`statements_only.tar.gz`) produced heavily with Claude; on December 12 his team delivered **15 complete Lean projects totaling 100,327 modules and 14,577,554 lines of Lean**, all independently checked by Andrew Sutherland at MIT by December 14.

| Dimension | OpenAI Internal Model (ATG) | Alpöge–Anonymous–Claude |
|---|---|---|
| **Authorship & workflow** | Manuscripts signed OpenAI; the papers say the theory was built with AI and do not describe the workflow | Alpöge and a colleague used Claude to obtain the results (per `history.md`, relaying their announcement) |
| **Mathematical Language** | Strassen asymptotic tensor spectra + $\mathrm{CAT}(0)$ + adelic tensor comparison | Classical arithmetic geometry / representation theory extensions (theta lifts, candidate "absolute shtukas") |
| **Distinct Highlights** | $\omega = 9/4$, Valiant hierarchy, Schanuel, odd $ζ$ values, Beal & EMW | Effective Roth, effective Mordell / Shafarevich, Artin/Dedekind conjectures, Skolem decidability |
| **Lean Scale** | 176k – 2.61M lines per audited family | 14.58M lines across 15 projects |

Two routes in entirely different languages touching ERH, $abc$, Vojta, and Zilber–Pink in the same week make a rare parallel sample; the ERH paper says its work was done independently of any knowledge of the other proofs and makes no claim of priority.
