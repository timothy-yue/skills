---
name: arena
description: Run parallel candidates at the same task, pick a base and graft the best of the rest into it.
disable-model-invocation: true
---

# Arena

Use when one attempt at a non-trivial artifact would lock in the wrong
shape. Open a todo list with one entry per phase (Frame, Fan out,
Cross-judge, Pick, Graft, Verify) before launching anything.

## A. Frame

Every candidate gets the same prompt, so the prompt is the contract.

1. State the artifact each candidate produces.
2. Write the rubric: 3 to 6 concrete, gradeable criteria for success on
   this task. The rubric is for picking in phase D. Candidates see only the
   task.
3. Pick the runners: one each on Opus, Astra and Grok at high effort, with
   the targets from the table in `../swe/SKILL.md` step 3 (resolve this
   skill's symlink first). Add runners for extra design directions, and
   repeat one model when the work is generation-bound rather than
   judgment-sensitive. If a target is unavailable, drop that seat, keep at
   least two runners, and say so.
4. Give each candidate its own output location: `isolation: "worktree"` in
   T3 Code, otherwise a scratch directory per candidate. The worktree
   exists only once the candidate starts, so its brief says to report the
   path.

## B. Fan out

Start every candidate in parallel with `delegate_task` (elsewhere, the
harness's subagent tool). Each brief holds the task, paths to shared
grounding, its output location, and a request for the artifact plus a short
rationale naming the alternatives it considered and rejected. If a
candidate produces nothing, continue with the rest and note the dropout.

## C. Cross-judge

Once every candidate finishes, start one read-only judge from a vendor other
than yours: Astra, or Opus when you run on a Codex model. The judge scores
each candidate by path label on every rubric criterion and recommends a
base. If no other vendor is available, skip the judge and say so.

## D. Pick a base

Read every candidate end to end. Score each against the rubric criterion by
criterion and compare with the judge. Agreement confirms the pick.
Disagreement means a bias or an ambiguous rubric, so read both rationales
before deciding. Pick the base a future maintainer can extend most easily
without breaking invariants. Break ties toward the cleaner boundary or the
smaller API.

## E. Graft

Walk each losing candidate once more for what is worth porting, usually one
or two things each. Fold each graft into the base by hand so the result
stays coherent under one mental model.

When the candidates converge on one shape, that is strong agreement. Ship
the consensus and skip grafting. When they diverge wildly, the frame was
under-specified. Reframe and re-run.

## F. Verify

Verify the result on the real artifact like any other output. If
verification finds a problem the arena missed, either the frame was wrong
(reframe and re-run) or a candidate caught it and the graft was missed
(return to phase E).

## Output

The synthesized artifact and a short note naming the base and why, the
judge's verdict or that it was skipped, each graft with its source
candidate, what was rejected and why, any convergence or dropouts, and the
verification result.
