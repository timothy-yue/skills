# Hillclimb

Iterative improvement of one metric against a target. One change, one
measurement, keep or revert. Never stack untested changes or claim a win
from reading code.

1. Ground the workload. Name the dimensions that move the result (data
   size, history, concurrency) and pick a case that reproduces the user's
   complaint. If none does, fix the repro first. Fix one metric, its better
   direction, and a stop predicate pairing a target with a minimum number of
   attempts, such as "50% better than baseline after at least 10 attempts".
   Use the user's numbers when given.
2. Build the harness, prove it separates the target case from easier ones,
   then freeze it (**Build the Lever**, **Explain the Number**). One command
   prints the median of N runs, the error count and the work done. Record
   the baseline and a green run of the regression gate.
3. Open a decision log outside the tree: `decision.tsv` with columns `id`,
   `hypothesis`, `change`, `before`, `after`, `delta`, `tests`, `verdict`,
   `note`. Read it before each attempt.
4. Ground each hypothesis in a named mechanism from step 1, such as "defer
   X off the boot path because it blocks first paint". For a perf metric,
   order hypotheses by the mantras in [Perf issue](perf-issue.md).
5. Give each hypothesis to its own worker, in parallel worktrees when they
   are independent. Measure with the frozen harness and run the gate. Keep
   a change only when the metric moves past noise and the gate stays green.
   Otherwise revert it in full. Commit each kept change alone, staging only
   its files. Log every attempt, kept or reverted.
6. On a plateau, pivot category, combine near-misses or try something more
   radical. Correctness and simplicity outrank the number: revert a win
   that breaks behavior, and keep a simplification that holds the number.
7. Stop when the predicate is met, or when every remaining idea costs more
   than it could win. Never relax the predicate.
8. Then [Opening a PR](opening-a-pr.md) with the kept commits in landing
   order, if authorized.

**Reply:** the metric and target, baseline to final with the percent delta,
attempts kept and reverted, each kept fix in one line, the `decision.tsv`
path and the next idea worth trying.
