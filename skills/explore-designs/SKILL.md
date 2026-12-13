---
name: explore-designs
description: Compare interactive HTML mockups of a screen and refine the chosen direction until the owner signs off.
disable-model-invocation: true
---

# Explore designs

Until sign-off, work in `<scratch>/<subject>-explore/` outside the repository.
Keep all codebases read-only and skip credential files. Open self-contained
HTML files locally without servers or installs. Preserve every presented
round so the owner can go back.

## 1. Ground the decision

Keep the owner's request verbatim. Identify what the screen must support
today and what growth the owner expects. Read the current screen, available
light and dark screenshots, and comparable screens in the product. Find the
actual theme tokens, spacing, radii, type and shared controls in the design
system. Read [`frontend-design`](../frontend-design/SKILL.md) and apply it
for craft within those constraints.

Whenever a round draws on another system, verify its vocabulary, limits
and defaults there first. Cite `file:line` and lead the presentation with
any contradiction of the brief.

## 2. Draw the first round

Build three or four directions in `explorations.html`. Each must change
where information lives, what stays visible or what takes another click.
Count styling variants as one direction.

Keep these conventions across rounds.

- Use inline CSS and JS. Give web fonts system fallbacks. Start with
  `<html data-theme="light">` regardless of OS preference. A compact bar
  switches directions and toggles `:root[data-theme]` between light and dark.
- Draw the whole feature at the product's content width with enough of the
  app shell to establish context. Use real names, labels and sample text.
  Make the interactions that distinguish the directions clickable.
- Reuse the project's controls, colors, fonts and shadows. If a direction
  needs a new shared control, name it for owner approval.
- Test growth with three or four upcoming sections and at least one complex
  input. Include a legend. Leave existing features unmarked, tag committed
  but unbuilt features quietly (`Planned`, `From v1`) and outline speculative
  features with dashes.
- Under each direction, give a one-sentence summary, **Wins**, **Breaks**
  and **Needs**. Cover precedent in the product, cost to change today's
  screen, how variants fit and what needs approval. When comparing options,
  include a table and recommend one, explaining what to borrow from the others.

## 3. Inspect and present every round

[Capture each direction](references/rounds.md#capture) and open every PNG
yourself, even when a worker built the mock. Try the switcher, theme toggle
and key interactions. Check clipping, alignment, density, overflow and dark
contrast. Fix defects and recapture affected views. Measure any claim such
as “the rail fits one screen” and report the number.

Show renders inline, link the interactive file and display it in the thread
if supported. Summarize each direction's tradeoffs and the recommendation.
List every invented value. Report the widths, themes and densities inspected.
Separate what can ship now from what needs data, endpoints or decisions.
For each design system deviation, give both values and approval status.
Number the decisions the owner still needs to make.

## 4. Refine or archive

**Feedback.** Make one new file per reply (`direction-a2.html`,
`direction-a3.html`, …). Keep the chosen structure unless the owner changes
it. Show empty, loading, failed, stale and long-content states below the
main view. Repeat step 3, reporting what changed and where each answer
landed. “Looks good, but move the filters” calls for another round.

**Approval.** Once the owner signs off on a specific round and direction,
[archive the rounds and decisions](references/rounds.md#archive). Return
the archive path. Implementation is a separate request. The owner can use
`implement-design` to start the build in a new thread.

## If delegating a mock

Give the worker the verbatim request, read-only and scratch constraints,
paths to this skill, `../frontend-design/SKILL.md`, screen, screenshots, design system
and previous round, and exact output paths. Request the HTML, captures,
tradeoffs or changes, measurements, invented values, questions and unverified
facts. Keep the visual judgment and recommendation yourself.
