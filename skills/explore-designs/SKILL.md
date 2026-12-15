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

Keep the owner's request verbatim. Name who uses the screen, their two or
three most frequent or critical tasks, and what they must see at a glance.
Ask the owner when the product and code don't settle this. Identify what
the screen must support today and what growth the owner expects. Read the
current screen, available light and dark screenshots, and comparable screens
in the product. Find the actual theme tokens, spacing, radii, type and
shared controls in the design system.

Design inside the product. Use its existing patterns for navigation, forms,
tables and feedback. Choose a familiar control over a novel one unless the
novel one measurably shortens a main task. Spend craft on hierarchy,
alignment, density and copy, not on a new visual identity. Name things by
what users understand, label each action with the verb that happens, and
make empty and error states say what to do next. Read
[`frontend-design`](../frontend-design/SKILL.md) only when the owner asks
for a new visual direction.

Whenever a round draws on another system, verify its vocabulary, limits
and defaults there first. Cite `file:line` and lead the presentation with
any contradiction of the brief.

## 2. Draw the first round

Build three or four directions in `explorations.html`. Make direction A
the conventional answer: today's screen, or the closest precedent in the
product, fixed using existing patterns. Each other direction must change
where information lives, what stays visible or what takes another click.
Count styling variants as one direction. Recommend a departure from A only
when its **Use** numbers beat A's.

Keep these conventions across rounds.

- Use inline CSS and JS. Give web fonts system fallbacks. Start with
  `<html data-theme="light" data-growth="off">` regardless of OS
  preference. A compact bar switches directions, toggles `:root[data-theme]`
  between light and dark, and toggles `:root[data-growth]`.
- Draw the whole feature at the product's content width with enough of the
  app shell to establish context. Use real names, labels and sample text.
  Make the interactions that distinguish the directions clickable.
- Reuse the project's controls, colors, fonts and shadows. If a direction
  needs a new shared control, name it for owner approval.
- With growth off, draw only what ships today, and judge **Use** there.
  With growth on, add three or four upcoming sections and at least one
  complex input to show the structure holds. Include a legend in the growth
  view. Leave existing features unmarked, tag committed but unbuilt features
  quietly (`Planned`, `From v1`) and outline speculative features with dashes.
- Under each direction, give a one-sentence summary, **Use**, **Wins**,
  **Breaks** and **Needs**. **Use** gives the clicks and scrolls for each
  main task and what is visible without scrolling. Cover precedent in the
  product, cost to change today's screen, how variants fit and what needs
  approval. When comparing options, include a table that leads with the
  **Use** numbers and recommend one, explaining what to borrow from the
  others. Let the main tasks decide the recommendation; precedent, cost and
  how well growth fits break ties.

## 3. Inspect and present every round

[Capture each direction](references/rounds.md#capture) and open every PNG
yourself, even when a worker built the mock. Try the switcher and theme
toggle. In each direction, perform every main task by clicking through the
mock and count clicks and scrolls. Check that controls look interactive,
labels say what happens, keyboard focus is visible and targets are at least
24px. Check clipping, alignment, density, overflow and dark contrast, and
the smallest supported width when the product has narrow layouts. Fix
defects and recapture affected views. Measure any claim such as “the rail
fits one screen” and report the number.

Show renders inline, link the interactive file and display it in the thread
if supported. Summarize each direction's task counts, tradeoffs and the
recommendation.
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

Give the worker the verbatim request, users and main tasks, read-only and
scratch constraints, paths to this skill, screen, screenshots, design system
and previous round, and exact output paths. Request the HTML, captures,
task counts, tradeoffs or changes, measurements, invented values, questions
and unverified facts. Keep the visual judgment and recommendation yourself.
