# Archive an approved design

Scratch folders do not survive, so copy every round (HTML and renders) to the
owner's chosen folder, or `~/Desktop/<subject>-designs/`. On macOS, write to that
path directly; listing `~/Desktop` itself can hang on a permission prompt.

Write `handoff.md` there. A new thread should be able to recover the decision
from this folder alone.

- The request verbatim, the checkout and branch, the approved file and the
  direction or sections in it, and the matching light and dark renders.
- The owner's decisions and answers, including scope, new shared controls and
  rejected options. If rounds disagree, say which one wins.
- Departures from the design system, with both values and approval status.
- Ordered tasks, each small enough to check on its own, with its check.
- What to settle first: facts the mock assumes but nobody verified, and
  behaviour it does not show, each listed against the task that depends on it.
- Invented content, so none of it reaches production.

Open the archived HTML and confirm the renders match the approved version. To
recapture, run [`shoot.cjs`](../scripts/shoot.cjs) on it (`--help` lists the
options). Mocks without `data-view` sections are captured whole; use `--run` to
click their direction switcher first.
