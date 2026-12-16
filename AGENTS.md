# AGENTS.md — OmniCAS/arithmetic-tensor-geometry

## Repository Purpose

This repository is OmniCAS's dedicated research knowledge base, computational lab, and verification tracker for **Euclidean / CAT(0) Tensor Spectral Geometry** and **Arithmetic Tensor Geometry (ATG)** (spanning Strassen's asymptotic spectrum, matrix multiplication lower bounds, two-error stability, adelic comparison, Fontaine $A_{\mathrm{inf}}$ spectral height inequalities, and their number-theoretic applications).

## Non-Negotiable Rules

1. **Four-dimensional evidence separation** (see `docs/AUTHORING.md`): never blur mathematical status, primary-source citation (`checkedAt`), external/local Lean 4 verification status, and small-scale Python numerical experiments.
2. **Honest Lean status**: local files under `lean/Challenge/` are reference statements (`status: "stated"`) unless independently compiled and checked by a comparator run in this repository. Never mark a `sorry`-containing item as `proved` or `certified`. External multi-kernel audits (e.g., Andrew Sutherland at MIT) are tracked explicitly as third-party audit records with commit hashes and dates.
3. **Bilingual symmetry & clean math**: `docs/book/zh/` and `docs/book/en/`, as well as `content/zh/` and `content/en/`, must maintain matching IDs and pass `npm run check` with zero unexpanded TeX commands and zero leaked host paths.
4. **Reproducible numbers, one source of truth**: `atglab/` is the reference implementation. `python3 scripts/export_vectors.py` writes `tests/fixtures/atg_vectors.json`; `tests/test_vectors.py` and `scripts/lab-core.test.mjs` replay it against `atglab/` and `web/lab-core.js`. Diagrams in `web/diagrams.js` must compute their labels through `web/lab-core.js` (no hand-typed numbers), and every four-decimal number in a worked example of `content/*/algorithms.json` must be a value of that fixture (`npm run check` enforces both). Browser numerics belong in `web/lab-core.js`, never in `web/lab.js`.
5. **Claims follow the sources**: state a theorem the way its paper states it (conditional clauses, hypotheses, logarithm base), say which formulas have not been re-checked against the primary text, and describe unrefereed results as claims. Do not copy audit status from memory: transcribe it from the audit page with its commit and date, and mark rows that could not be re-verified.
6. **Pre-commit check**: always run `npm run check` and `npm run build` before committing. If `atglab/` changed, run `npm run vectors` first.
