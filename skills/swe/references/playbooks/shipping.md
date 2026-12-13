# Shipping

Runs only on the user's explicit authorization to merge. Land verified PRs
bottom-up and keep hands off the stack while it lands.

1. Verify each PR independently. One fresh reviewer per PR, on a provider
   other than its author's (SWE step 5), runs the change on the matching surface, parent against head, and
   returns `PASS`, `PASS+NOTES` or `FAIL` with the head SHA it ran. Green CI
   and bot approvals are not verdicts.
2. Find the run. Walk up from the lowest unmerged PR and stop at the first
   without `PASS` or `PASS+NOTES`. The PRs below it are the run, and the top
   one is the ceiling.
3. Recheck verdicts before trusting them. A rebase moves every PR above it
   to a new SHA. Compare `git patch-id` at the verdict SHA with the current
   head. A changed patch needs a fresh verdict, unless it differs only in
   tests, docs or lint config and builds the same apart from noise. Name
   those files.
4. Land bottom-up, one PR at a time, always the run's lowest unmerged PR
   (`pull_request_merge`, or `gh pr merge --squash`). Read the PR back: it
   counts as landed when it reads merged with trunk as its base. A queued
   merge or armed auto-merge has not landed. Then retarget the next PR to
   trunk, move its patch onto the merge result, push with
   `--force-with-lease`, and apply step 3 before merging it.
5. Change nothing else while the run lands, and `watch_pull_request` it. If
   a merge stalls, find out why before touching anything.
6. Stop at the ceiling. Extending the run takes new verdicts.

**Reply:** the run and its ceiling, each verdict and its reviewer, what
landed and how you confirmed it, and what the next gap needs.
