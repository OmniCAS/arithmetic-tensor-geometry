# Four Number-Theory Families & Concurrent Routes

Across December 12–14, 2026, OpenAI's repository applied Arithmetic Tensor Geometry to four major number-theory families (16 preprints in total). During the same week, Anthropic researcher Levent Alpöge and an anonymous colleague submitted a completely separate, massive Lean formalization built via a traditional arithmetic-geometry approach using Claude.

## The Four ATG Number-Theory Families

| Family | Date | Papers | Claimed Theorems | Role of ATG |
|---|---|---|---|---|
| **Family 382** (Transcendence & Periods) | 2026-12-12 | 8 | Complex & $p$-adic Schanuel (hence algebraic independence of $e, \pi$ and four exponentials), joint independence of $\pi, ζ(3), ζ(5), \dots$, Zagier MZV dimensions, Leopoldt & Gross–Kuz'min, Mumford–Tate for abelian varieties | Core ATG + adelic Hodge-filtration comparison + period monodromy to rule out unexpected algebraic relations. |
| **Family 383** (Diophantine Problems) | 2026-12-12 | 3 | Effective $abc$ ($c \le \max\{\mathrm{tow}_6(10^{15}N), \mathrm{rad}(abc)^{1+ε}\}$ plus primitive-recursive optimal $K_ε$ for rational $ε$), number-field $abc$, effective truncated Vojta & strong Bombieri–Lang, effective Zilber–Pink | Encodes coprime triples and boundary contact orders into multi-prime congruence tensors bounded via spectral comparison. |
| **Family 384** (Zeta Functions) | 2026-12-12 | 1 | Extended Riemann Hypothesis (ERH) for Dedekind $ζ_K(s)$ over every number field (yielding RH, GRH for primitive Dirichlet characters, finite-order Hecke & Artin $L$-functions) | **Tensor Stepanov–Bombieri**: auxiliary prime $q$ supplies Frobenius shadow $b^m \equiv b \pmod{q}$ while placed tensors preserve log-rank jump against prime-interval excess. |
| **Family 385** (Perfect Powers & Beal) | 2026-12-14 | 4 | Beal's conjecture ($x^i + y^j = z^k, i,j,k \ge 3 \implies \gcd(x,y,z) > 1$), new FLT proof (6-line Lean deduction), positive Nagell–Ljunggren, signed rational Catalan, Erdős–Mollin–Walsh (EMW) conjecture | Bypasses the six-fold tower of effective $abc$ via simultaneous adelic comparison + Fontaine $A_{\mathrm{inf}}$ height bounds + degree 6 & 12 covers ($U^6 = 1$) + Eisenstein factorization, reaching $M < 2^{57}$. |

## Why Effective abc Alone Does Not Close Beal

Applying Family 383's effective $abc$ bound at $ε = 1/42$ to a hyperbolic signature yields a uniform bound of $\mathrm{tow}_6(43 \cdot 10^{15})$ — astronomically beyond exhaustive search. Family 385 therefore develops a degree-independent absolute spectral height inequality with small explicit constants, reducing two-or-more $4$-full terms to $M < 2^{57}$ and finishing two-cube cases over $\mathbb{Z}[ζ_3]$ ($M < 2^{55}, k \le 38$).

## Concurrent Control Experiment: OpenAI ATG vs. Alpöge–Claude

On December 7, 2026, Levent Alpöge published 41 statements-only Lean files (`statements_only.tar.gz`) produced heavily with Claude; on December 12 his team delivered **15 complete Lean projects totaling 100,327 modules and 14,577,554 lines of Lean**, all independently checked by Andrew Sutherland at MIT by December 14.

| Dimension | OpenAI Internal Model (ATG) | Alpöge–Anonymous–Claude |
|---|---|---|
| **Workflow** | Unreleased internal model under fixed thinking budget | Human arithmetic geometer crafting definitions + heavy Claude collaboration |
| **Mathematical Language** | Strassen asymptotic tensor spectra + $\mathrm{CAT}(0)$ + adelic tensor comparison | Classical arithmetic geometry / representation theory extensions (theta lifts, candidate "absolute shtukas") |
| **Distinct Highlights** | $\omega = 9/4$, Valiant hierarchy, Schanuel, odd $ζ$ values, Beal & EMW | Effective Roth, effective Mordell / Shafarevich, Artin/Dedekind conjectures, Skolem decidability |
| **Lean Scale** | 176k – 2.61M lines per audited family | 14.58M lines across 15 projects |

Having two disjoint frameworks reach ERH, $abc$, Vojta, and Zilber–Pink in the same week highlights both the genuine path originality and the remarkable structural compactness of ATG.
