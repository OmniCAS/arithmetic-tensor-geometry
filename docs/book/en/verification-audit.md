# Four-Dimensional Evidence & MIT Multi-Kernel Lean 4 Audits

Evaluating hundreds of thousands to millions of lines of AI-generated Lean alongside unrefereed PDF preprints requires strictly separating **kernel soundness**, **statement fidelity**, **unformalized prose review**, and **human mathematical comprehension**.

## What Machine Formalization Guarantees — and What It Does Not

Popular coverage often claims that Lean "cannot guarantee there are no hidden bugs in intermediate core lemmas." That statement conflates **unformalized PDFs** with **axiom-clean, multi-kernel-verified Lean theorems**:

1. **Eliminated by Multi-Kernel Replay**: When `#print axioms` reports strictly Lean's three standard axioms (`propext`, `Classical.choice`, `Quot.sound`) — with zero `sorry`, zero custom axioms, and no `native_decide` / `Lean.ofReduceBool` — and both the per-module replay through Lean's own kernel (`leanchecker`) and independently written checkers (`lean4lean`, `nanoda`, `con-leche`, `con-ron`) accept the proof, **no flaw inside intermediate lemmas can leave the top-level statement logically unsupported** (assuming the kernels themselves are sound). For short, elementary statements matching Mathlib or DeepMind's `FormalConjectures` verbatim (`BealConjecture.beal_conjecture`, `FermatLastTheorem`, `RiemannHypothesis`), logical validity depends only on kernel soundness and those few lines of statement definition.
2. **Four Genuine Tasks That Still Take Years of Human Work**:
   - **Unformalized manuscripts**: The last ratio given in `history.md` of `openai/math` is 300 / 719 ≈ 42% of top-line results with Lean proofs, dated 2026-10-07; families added since then did not update it. For the families covered here, the main results of the other three Family 385 papers (including the EMW conjecture), the Mumford–Tate conjecture of Family 382 and the adelic comparison of Hodge filtrations are **outside the formalization**. Errors in manuscripts are not hypothetical: the same `history.md` records the withdrawal, on 2026-10-07, of three related manuscripts after a sign error invalidated a cancellation argument.
   - **Divergent Lean vs. PDF proof paths**: `lean/docs/385.md` in `openai/math` explicitly notes that the Lean proof of Beal's conjecture **differs from the proof in the first paper** and that the formalization does not cover the main results of the other three papers, so the prose still requires independent mathematical review.
   - **Complex statement fidelity**: Challenge files for truncated Vojta, mixed Shimura Zilber–Pink, and Artin $L$-functions span hundreds to over a thousand lines of definitions that domain experts must audit against classical conjectures.
   - **Peer review, understanding, and prize rules**: Both the Beal Prize and Clay Millennium rules mandate peer-reviewed journal publication and mathematical community acceptance.

## Independent Multi-Kernel Audit Ledger (Andrew Sutherland, MIT — Checked 2026-12-16)

```figure
fig-audit-dashboard
```

The figures below are transcribed from the public audit pages maintained by MIT computational number theorist Andrew Sutherland (192-core AWS machines; every step that runs proof code runs in a sandbox without network access; orchestrated with Claude Code; `Lean v4.34.1`, `Mathlib d13f23b7`). The Status column is each page's headline; the per-check results are on the pages:

| Audit Page (`math.mit.edu/~drew/`) | Source & Family | Modules | Lean Lines | Status | Statement Alignment Notes |
|---|---|---:|---:|---|---|
| [beal/](https://math.mit.edu/~drew/beal/) | `openai/math` Family 385 (`d8a83e95`) | 925 | 176,218 | **All pass** (Dec 15) | `Beal` matches `FormalConjectures` verbatim; FLT in 6 lines; 3 standard axioms |
| [erh/](https://math.mit.edu/~drew/erh/) | `openai/math` Family 384 (`0a7d702b`) | 1,081 | 199,784 | **All pass** (Dec 12) | `riemannHypothesis` uses Mathlib's standard definition; 5/5 theorems on 3 axioms |
| [abc/](https://math.mit.edu/~drew/abc/) | `openai/math` Family 383 (`d8a83e95`) | 1,189 | 248,201 | **All pass** (Dec 15) | `ClassicalABC` matches `FormalConjectures` verbatim |
| [vojta/](https://math.mit.edu/~drew/vojta/) | `openai/math` Family 383 (`d8a83e95`) | 1,789 | 374,926 | **All pass** (Dec 15) | Complex geometric boundary definitions require expert audit |
| [schanuel/](https://math.mit.edu/~drew/schanuel/) | `openai/math` Family 382 (`0a7d702b`) | 5,993 | 1,410,020 | Running (Dec 12) | Complex Schanuel, $e, \pi$ independence, four exponentials |
| [leopoldt/](https://math.mit.edu/~drew/leopoldt/) | `openai/math` Family 382 (`0a7d702b`) | 6,313 | 1,472,152 | Running (Dec 12) | $p$-adic Schanuel, Leopoldt, odd $ζ$ values, Zagier MZV |
| [zilber-pink/](https://math.mit.edu/~drew/zilber-pink/) | `openai/math` Family 383 (`d8a83e95`) | 13,808 | 2,607,454 | Running (Dec 15) | Mixed Shimura optimal subvarieties & computable degree bounds |
| [alpoge-anon-claude/](https://math.mit.edu/~drew/alpoge-anon-claude/) | Alpöge–Anonymous–Claude (15 projects) | 100,327 | 14,577,554 | **All pass** (Dec 14) | Includes bridges from $abc$/ERH to `FormalConjectures` & RFC 3161 timestamps |

Three caveats for reading the table:

- **"All pass" is not a single check**: each audit page lists a sandboxed build, `#print axioms`, a per-module replay through Lean's own kernel (`leanchecker`), a `lean4lean` replay, and runs of `nanoda`, `con-leche`, `con-ron` and Comparator-style statement matching on the exported proof. The pages also state that what is checked are the statements in OpenAI's challenge files; whether those statements are the theorems the papers claim is outside the checks.
- **Status moves with commits, and two rows are not yet reconciled**: the `abc/` page records that on December 12 `MinimalFourTermException` was rejected by `lake comparator` (an auxiliary instance had different proof terms in challenge and solution, with identical statements), and that it passed on December 15 at `d8a83e95` after OpenAI edited the challenge file. When this repository re-checked on 2026-12-16, the retrievable snapshots of `vojta/` and `zilber-pink/` (fetched December 15, 15:00 UTC) were still at commit `0a7d702b`: the three Vojta challenges and the Zilber–Pink challenge each failed `lake comparator` for the same kind of reason while every other completed check passed; Zilber–Pink had three further checks that did not complete (`nanoda` stopped at a size limit of the checker on that export), and the line count read 2,607,453. The commit, date and status in those two rows are carried over from the first version of this ledger and have not been matched against the live pages again; rely on the audit pages before quoting them.
- **There is no Family 379 row**: no external replay record for the family containing $\omega = 9/4$ is tracked here yet; its upstream formalization scope is in `lean/docs/379.md` of `openai/math` (for example, the extension to infinite-dimensional Hilbert spaces and the per-size lower bound $\lceil n^{9/4}/2 \rceil$ are not formalized).

> **Local scope note**: This repository does not mirror those multi-hundred-megabyte proof export trees. Local files under `lean/Challenge/Main.lean` record reference target statements marked strictly as `stated`, while finite numerical models live in `atglab/` with automated unit tests in `tests/`.
