# Four-Dimensional Evidence & MIT Multi-Kernel Lean 4 Audits

Evaluating hundreds of thousands to millions of lines of AI-generated Lean alongside unrefereed PDF preprints requires strictly separating **kernel soundness**, **statement fidelity**, **unformalized prose review**, and **human mathematical comprehension**.

## What Machine Formalization Guarantees — and What It Does Not

Popular coverage often claims that Lean "cannot guarantee there are no hidden bugs in intermediate core lemmas." That statement conflates **unformalized PDFs** with **axiom-clean, multi-kernel-verified Lean theorems**:

1. **Eliminated by Multi-Kernel Replay**: When `#print axioms` reports strictly Lean's three standard axioms (`propext`, `Classical.choice`, `Quot.sound`) — with zero `sorry`, zero custom axioms, and no `native_decide` / `Lean.ofReduceBool` — and four independent kernels (`leanchecker`, `lean4lean`, `con-leche`, `con-ron`) accept every module, **no hidden flaw inside intermediate lemmas can invalidate the top-level theorem**. For short, elementary statements matching Mathlib or DeepMind's `FormalConjectures` verbatim (`BealConjecture.beal_conjecture`, `FermatLastTheorem`, `RiemannHypothesis`), logical validity depends only on kernel soundness and those few lines of statement definition.
2. **Four Genuine Tasks That Still Take Years of Human Work**:
   - **Unformalized manuscripts**: Roughly 58% of top-line results in `openai/math` lack Lean proofs (including the other three Family 385 papers / EMW conjecture, Mumford–Tate, and adelic Hodge comparison). Earlier October 2026 unformalized drops indeed suffered rapid retractions over sign errors.
   - **Divergent Lean vs. PDF proof paths**: `lean/docs/385.md` explicitly notes that the Lean proof of Beal's conjecture differs from the proof in the first PDF preprint, so the prose paper still requires independent peer review.
   - **Complex statement fidelity**: Challenge files for truncated Vojta, mixed Shimura Zilber–Pink, and Artin $L$-functions span hundreds to over a thousand lines of definitions that domain experts must audit against classical conjectures.
   - **Peer review, understanding, and prize rules**: Both the Beal Prize and Clay Millennium rules mandate peer-reviewed journal publication and mathematical community acceptance.

## Independent Multi-Kernel Audit Ledger (Andrew Sutherland, MIT — Checked 2026-12-16)

All audits below were run by MIT computational number theorist Andrew Sutherland in an air-gapped 192-core AWS sandbox (`Lean v4.34.1`, `Mathlib d13f23b7`, orchestrated with Claude Code):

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

> **Local scope note**: This repository does not mirror those multi-hundred-megabyte proof export trees. Local files under `lean/Challenge/Main.lean` record reference target statements marked strictly as `stated`, while finite numerical models live in `atglab/` with automated unit tests in `tests/`.
