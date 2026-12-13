# Visual parity

The baseline is the spec, and an image diff decides equivalence.

1. Build the baseline before any migration: a harness that screenshots the
   current component in every state, plus the target when matching two
   implementations. No baseline, no parity claim.
2. Hold the harness, the baseline images and the component structure fixed.
   If the baseline looks wrong, stop and ask the user.
3. Migrate shared primitives first, then one component per worker, each in
   its own worktree.
4. Diff each component against its baseline on the matching surface. A
   nonzero diff fails. Investigate the delta and repeat until it is zero.
5. Then [Opening a PR](opening-a-pr.md) per component or safe batch, if
   authorized.

**Reply:** components migrated, each diff result, the harness location and
what's left.
