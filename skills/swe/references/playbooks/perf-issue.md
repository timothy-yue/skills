# Perf issue

Tie every change to a measurement (**Explain the Number**). Reading source
is not measuring.

1. Capture a baseline on the matching surface with a realistic workload: a
   profile or trace plus the number, its run count and spread.
2. Find the limiter in the profile, then work the mantras in order, cheapest
   first, and stop at the first that meets the target:
   1. Don't do it.
   2. Do it, but don't do it again.
   3. Do it less.
   4. Do it later.
   5. Do it when they're not looking.
   6. Do it concurrently.
   7. Do it cheaper.
3. Try one hypothesis at a time and measure it against the baseline before
   the next (**Sequence Verifiable Units**). Revert an attempt that doesn't
   move the number past noise. Settle the interface first if a fix crosses
   a function boundary.
4. Capture the post-fix profile and compare both artifacts in a queryable
   form, such as JSON loaded into sqlite and diffed. An inconclusive or
   wrong-surface comparison is a fail.
5. Cite the measurement in the PR. Then [Opening a PR](opening-a-pr.md), if
   authorized.

For sustained improvement against a target, use [Hillclimb](hillclimb.md).

**Reply:** baseline, post-fix number and delta with run count and spread,
the limiter, and artifact paths.
