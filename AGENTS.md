# AGENTS.md — OmniCAS/arithmetic-tensor-geometry

## Repository Purpose

This repository is OmniCAS's dedicated research knowledge base, computational lab, and verification tracker for **Euclidean / CAT(0) Tensor Spectral Geometry** and **Arithmetic Tensor Geometry (ATG)** (spanning Strassen's asymptotic spectrum, matrix multiplication lower bounds, two-error stability, adelic comparison, Fontaine $A_{\mathrm{inf}}$ spectral height inequalities, and their number-theoretic applications).

## Non-Negotiable Rules

1. **Four-dimensional evidence separation** (see `docs/AUTHORING.md`): never blur mathematical status, primary-source citation (`checkedAt`), external/local Lean 4 verification status, and small-scale Python numerical experiments.
2. **Honest Lean status**: local files under `lean/Challenge/` are reference statements (`status: "stated"`) unless independently compiled and checked by a comparator run in this repository. Never mark a `sorry`-containing item as `proved` or `certified`. External multi-kernel audits (e.g., Andrew Sutherland at MIT) are tracked explicitly as third-party audit records with commit hashes and dates.
3. **Bilingual symmetry & clean math**: `docs/book/zh/` and `docs/book/en/`, as well as `content/zh/` and `content/en/`, must maintain matching IDs and pass `npm run check` with zero unexpanded TeX commands and zero leaked host paths.
4. **Reproducible numbers**: every worked-example number in `content/*/algorithms.json` and SVG diagrams in `web/diagrams.js` must be backed by deterministic calculations in `atglab/` and covered by `tests/test_atglab.py`.
5. **Pre-commit check**: always run `npm run check` and `npm run build` before committing.
