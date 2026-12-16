# Four-Dimensional Evidence & MIT Multi-Kernel Lean 4 Audits

A verified Lean theorem can support one conclusion in a paper. Its other results, written proofs and numerical experiments need separate evidence. Start with the exact statement, then check which tools examined it.

## Eight independent audit records

On 2026-12-16 at 18:10 UTC we checked seven OpenAI reports and one comparison report published by [Andrew Sutherland at MIT](https://math.mit.edu/~drew/). Card verdicts follow the source pages. Tool badges also flag explicitly interrupted whole-closure replays. Reports share dependencies, so adding their line counts would double count code.

```figure
fig-audit-dashboard
```

## How to read a verification run

1. **Locate the statement.** The challenge specifies a proposition and the solution supplies a proof. A challenge template can contain `sorry`. Check which axioms the solution target actually depends on. The three standard axioms here are `propext`, `Classical.choice` and `Quot.sound`.
2. **Check the comparison.** Comparator tests the solution against the challenge. Comparing source text with Formal Conjectures is a separate step. For example, the RH statement in [ERH](https://math.mit.edu/~drew/erh/) uses Mathlib’s definition. The Artin statement locates strip zeros and poles, leaving poles on the line possible.
3. **Check the scope of replay.** `--from-export` checks an export. Per-module replay checks modules individually. A `--fresh` run replays the entire dependency closure including Mathlib in one process. Where the lean4lean bundled with Lean 4.36 could not read 4.34 exports, the audit used compatible replay builds. Badges summarize each tool. See the source pages for individual runs.
4. **Return to the mathematics.** Assuming the axioms and kernel are sound, replay supports the logical derivation of the formal statement. Readers must still compare definitions, quantifiers and exceptional sets with the paper. Small examples test implementations on specific inputs.

## Why only one of two interrupted runs changes the verdict

- [Complex Schanuel](https://math.mit.edu/~drew/schanuel/) passed all nine individual challenges and full lean4lean replay. Lean’s own whole-closure replay ran out of memory. The page includes this stop in its headline, hence the partial status.
- [Zilber–Pink](https://math.mit.edu/~drew/zilber-pink/) passed export checks and full lean4lean replay. The source describes a machine interruption during `leanchecker --fresh` but excludes it from its results table. We retain its passing headline and flag the unfinished attempt. Neither stop rejected a declaration.
- [Leopoldt and periods](https://math.mit.edu/~drew/leopoldt/) passed Lean export checks. The timeline records the successful exit code for whole-closure lean4lean replay. Its log was not retained.

## What changed before the reruns

On December 12 differing auxiliary proof terms in the challenge and solution prompted Comparator rejections. At revision `d8a83e95f278`, [abc](https://math.mit.edu/~drew/abc/) and [Vojta](https://math.mit.edu/~drew/vojta/) had changed instance selection in challenge files. Solution exports remained byte-identical. Zilber–Pink changed both the challenge and three proof modules. Include the revision when citing the reruns.

**The comparison has two editions.** The [original Alpöge–Anonymous–Claude release](https://math.mit.edu/~drew/alpoge-anon-claude/release/index.html) had 14 archives and 15 projects totaling 14,577,554 lines counted project by project. All 41 published statements passed target comparison and Lean kernel checks. Some independent tools hit limits. The checking team made 12 edits preserving declaration statements and reorganized names. Our card uses the [December 16 readable edition](https://math.mit.edu/~drew/alpoge-anon-claude/), totaling 14,579,190 lines. Its 56 proof files underwent eight checks apiece for 448 checks plus 50 whole-closure replays. Of 62 further theorems, 60 have separate challenges outside the original 41.

## Limits of paper coverage and local reproduction

- The [Beal audit](https://math.mit.edu/~drew/beal/) covers Beal and the resulting Fermat’s Last Theorem. The [Family 385 scope](https://github.com/openai/math/blob/main/lean/docs/385.md) states that Lean follows a different proof and leaves the other three papers’ main results, including EMW, outside this formalization.
- The [Family 382 scope](https://github.com/openai/math/blob/main/lean/docs/382.md) omits general tensor bounds, Hodge filtration comparison, the monodromy theorem for period relations and Mumford–Tate for abelian varieties. For [Family 379](https://github.com/openai/math/blob/main/lean/docs/379.md) we track upstream scope only. The matrix exponent and per-size gate lower bounds require separate checks.
- Local `lean/Challenge/Main.lean` contains two reference targets marked `stated`, both with `sorry`. One paraphrases Beal’s common-divisor condition. The other records only the tripod ratio arithmetic. The [lab](#/lab) and `atglab/` share test data for finite inputs.
