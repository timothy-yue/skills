# Design rounds

## Capture

From the project root, run [shoot.cjs](../scripts/shoot.cjs) with the
project's existing Playwright and Chromium. For a switcher, select each
direction explicitly and use a unique suffix so the next capture preserves
it. Adapt the expression to the mock's controls.

```sh
node "<skill-dir>/scripts/shoot.cjs" "<round>.html" \
  --show "document.querySelector('button[data-direction=B]').click()" --name b
```

For a single default view, omit both flags. The script sets the theme
before running `--show` on each page. Check that the intended direction is
visible in both full-page PNGs (light and dark) and the light viewport PNG.
`--scroll <selector>` applies only to the viewport.
Record the actual viewport sizes and selection steps with the captures.

Capture every direction with growth off, which is the mock's default. Then
capture the recommended direction with growth on, chaining it into
`--show` and using a separate suffix such as `--name b-growth`:

```sh
--show "document.querySelector('button[data-direction=B]').click();
        document.documentElement.dataset.growth = 'on'"
```

If the product supports narrow layouts, add `--narrow <px>` with its
smallest supported width. That writes a light full-page PNG at that width
and checks it for horizontal overflow too.

If needed, adapt a copy of the script beside the mock. If the project lacks
a working browser, use an available browser tool for equivalent captures
or ask the owner for access. Keep the project unchanged.

## Archive

Copy every round's HTML, renders and capture scripts to the owner's chosen
folder or `~/Desktop/<subject>-designs/`. Preserve earlier rounds. If the
build needs a local copy, also copy the approved round into the project's
git-ignored output directory. A fresh worktree can rely only on the
external archive.

Start `handoff.md` in the external archive. Record enough for a new thread
to recover the decision from that folder alone.

- The verbatim request, checkout and branch, approved round and direction,
  how to select it, and the matching light and dark renders with viewport sizes.
- The owner's decisions, including scope, shared controls, rejected options
  and any deviations from the design system with both values and approval status.
- Invented data, unresolved questions and assumptions to verify before use.
- Ordered implementation tasks, each with its own check.

Open the archived HTML at the chosen direction and verify the renders
match the final revision. Recapture stale or missing views.
