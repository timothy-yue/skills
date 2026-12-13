# Bug fix

Every shipped line traces to runtime evidence. A change that "might help" is
a hypothesis: it ships once evidence confirms it and is reverted when
evidence refutes it.

1. Reproduce on the matching surface. When it won't fire directly,
   synthesize the trigger, tighten conditions or instrument until it does.
   Ask the user only about a target the surface cannot reach, after driving
   it as far as it goes. Done when the repro fails reliably and its output
   is captured.
2. Bisect the cause. List candidate hypotheses, seeded by a trace of the
   subsystem and `git log` for regressions. Each round, take the split that
   eliminates the most and get runtime evidence for it. Instrument when
   state is unclear. Done when one mechanism survives with runtime evidence
   behind it (**Fix Root Causes**). After two failed fixes, apply **Attack
   the Premise**.
3. Fix at the root and at every other site with the same fault. Settle the
   interface first if the fix crosses a function boundary.
4. Verify with the same repro on the same surface, failing before and
   passing after. Unit tests show branch behavior, not bug absence. An
   inconclusive or wrong-surface run is a fail.
5. When a cheap local test reproduces the bug, commit it before the fix
   (**Sequence Verifiable Units**).
6. Then [Opening a PR](opening-a-pr.md), if authorized.

**Reply:** what was broken, the root cause, the fix, and the
failing-then-passing repro output verbatim.
