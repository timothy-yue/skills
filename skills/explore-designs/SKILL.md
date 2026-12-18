---
name: explore-designs
description: Settle what a screen should be by drawing several answers side by side, then refining the chosen one until you sign off.
disable-model-invocation: true
---

# Explore designs

Settle what a screen should be by drawing it, cheaply and several times, before
anyone builds it. Each round is one self-contained HTML file the owner can open,
PNG renders of it, and a short written case.

A mock is a sketch of a decision, so it is honest: real tokens, real content,
real constraints, and a visible mark on everything that does not exist yet.

Work in `<scratch>/<subject>-explore/`, outside the repository. The project and
any other codebase you research stay read-only until sign-off. Each round is a
new file (`explorations.html`, `direction-a2.html`, `direction-a3.html`, …),
because the owner compares rounds and sometimes goes back.

## 1. Find the question

Read what the mock has to be true to:

- **The owner's words.** Keep the request verbatim. It goes in the mock, in every
  brief, and is what the result is judged against.
- **The screens today.** Their code, screenshots in both themes, and what they
  already do about the request, so no direction offers shipped behaviour as new.
- **The neighbours.** How similar screens in the same product already solve this,
  so a direction can say "matches the pattern in X".
- **Where the screen is headed.** If the owner says more features are coming,
  judge the directions on how they hold up at that size, not on how they look
  today.
- **The design system.** Design docs, actual token values for both themes, and
  the existing controls.
- **The data.** The types, limits and behaviour the feature would sit on. Cite
  `file:line`. Where the code contradicts the request, that is often the most
  valuable thing a round finds, so lead the presentation with it.

Then write down four things:

- **The question** the round answers, in one line, at the level the owner asked
  at. A request about a feature or a page gets a structural question: for an
  orders page it might be *Where do the filters live, and is a saved view
  something you keep?* Narrow to one interaction only when the owner names that
  interaction.
- **The example**: one concrete case from the owner's request. If the request has
  none, take a real one from the product's data, big enough to show the hard
  cases: for an orders table, forty orders across six customers, one still
  processing, one with a failed payment, and one customer name long enough to
  wrap. It runs through every direction, so they compare like for like.
- **The main tasks**: the two or three things people come to this screen to do.
- **The look**, locked or open:
  - *Locked* when adding a feature or changing a screen in an existing product.
    The design system is the boundary. Name any new shared control a direction
    needs, for sign-off.
  - *Open* when the product is new, or the owner asks for a whole-app redesign,
    a new direction or a different feel ("more premium"). Each direction then
    brings its own palette, type and materials. The request outranks the
    project's existing design docs; list what each direction would replace.

Make these calls yourself and say what you chose. Draw first; the owner's
decisions are easier to make looking at a mock, so questions go at the end of
the round.

## 2. Draw three or four answers

Directions differ in information architecture, not in skin: where things live,
what is always visible, what costs a click. Two directions that differ only in
styling are one direction. Name each for its answer ("Filter bar", "Side
panel", "Saved views"), and take each idea far enough that the owner could
fall for it. At least one should question an assumption in today's design.

Build `explorations.html` as one file with a view per direction. The bar switches
between them, so each direction has the whole page to itself:

- **Bar.** Sticky on every view: subject and round, Overview, each direction by
  letter and name, Compare, the legend, and a light/dark toggle. The open view is
  marked, and the theme carries across views. Theme lives on `:root[data-theme]`
  and starts at `light`.
- **Legend.** Small and quiet at the right of the bar, so it is in sight beside
  every screen: a swatch drawn exactly like the marker, then a few words
  ("Speculative", "Planned", "No mark: exists today"). Add a swatch for any code
  the screens use themselves, such as a colour dot per person. It takes a second
  line when the bar is full.
- **Overview.** Opens first. The question as the headline, one line per direction
  linking to its view, the request quoted, and which content is invented.
- **A full page per direction.** The main screen as it would ship: a realistic
  page at the product's content width inside a hint of its shell, carrying the
  whole example at real density. Below it, smaller frames for the hardest input
  open, the popovers and dialogs the direction depends on, and the states the
  main view hides (empty, loading, failed). A caption under each frame says why
  it is this way and what it reuses from today. Phone products draw screens
  375px wide, up to four across a 1600px page.
- **A flow, only when the answer is one.** If the direction's answer is a
  sequence across screens, such as a checkout or a setup wizard, draw it as a
  row of three to five screens following the example. Do not walk one screen
  through small state changes; draw it once, with its states beside it.
- **Notes per direction.** What it is, **Wins**, **Breaks**, and **Needs** (what
  must be built or signed off). Breaks name a real situation it fails: *with the
  detail panel open, only five of the eight columns fit at the narrowest width.*
- **Compare.** A table whose rows are the owner's situations, in their words,
  plus clicks per main task, new shared controls and build size. Then one
  recommendation, usually a blend: which direction to start from and what to
  borrow from each of the others.

Draw the present feature completely, including its hardest input, plus the next
features likely to strain the structure. Use the product's real names, labels,
data and photos. Make live the controls a direction depends on. Inline the CSS,
JS and images (as data URIs) so the file still opens years later; web fonts may
link out if they fall back to system fonts.

Each view is a `<section data-view="b">` opened by any `<a href="#b">`, in the bar
or in the text. Use this switcher; the capture script relies on it. Controls inside
the mocked screens are buttons, so they leave the URL alone.

```html
<style>[hidden] { display: none !important }</style>
<script>
  const views = [...document.querySelectorAll('[data-view]')];
  function openView() {
    const open = views.find((v) => v.dataset.view === location.hash.slice(1)) ?? views[0];
    for (const v of views) v.hidden = v !== open;
    for (const a of document.querySelectorAll('.bar a[href^="#"]'))
      a.setAttribute('aria-current', a.hash === `#${open.dataset.view}`);
    scrollTo(0, 0);
  }
  addEventListener('hashchange', openView);
  openView();
</script>
```

Mark what is not real, and key each marker you use in the legend:

| Marker | Meaning |
| --- | --- |
| None | Exists today |
| Small quiet `Planned` tag | Needed by this direction, or committed, but not built |
| Dashed outline | Speculative: might exist one day |
| Dotted underline | Invented sample content |

### Craft

The owner's standard is the version that ships, with every detail sweated. Work
like the product's own lead designer. When the look is locked, reach that
standard with the system's own tokens and controls. When it is open, choose
palette, type and form for this product's subject and audience, not the defaults
you would reach for on any brief: a bill can read as a receipt, an order as a
kitchen ticket.

- **The page looks like the product.** Match the neighbours' page anatomy,
  control sizes and spacing before inventing anything. A data screen is dense
  and calm like the screens beside it, not a landing page or a phone app.
- **Draw real volume.** Enough rows, columns and text to show where the layout
  strains: the widest table, the longest name, the row that failed. Measure what
  fits at the narrowest supported width and report it.
- **Group with type, space, alignment and hairlines.** A raised surface means
  something floats: a popover, a dialog, a side panel, the one active item. Do
  not nest bordered boxes.
- **One loud thing per screen**, usually the number, name or result people came
  for. Everything else steps back through size and tone.
- **Type does the hierarchy.** Few sizes, clearly apart. Tabular figures wherever
  numbers line up.
- **Tables carry the work.** Numbers right-aligned with units in the header, a
  sticky header, the identifying column first and frozen when the table scrolls
  sideways, totals where people add up. Recalculate rates from summed counts
  rather than averaging them, and check that the sample numbers add up.
- **Structure is information.** Borders, numbering, labels and dividers say
  something about the content. Number only real sequences, put no label above a
  heading that the heading already says, and keep design commentary in the
  captions under a frame, never as banners inside the mocked product.
- **Colour carries meaning**: state, owner, urgency, the main action. No
  decorative gradients, illustrations or shadows the product does not already
  use.
- **Copy is design.** Name things as people say them. Label a button with what
  happens ("Send invoice", not "Submit") and keep that name through the flow.
  Empty and error screens say what happened and offer the next step.
- **The small things agree.** Shared left edges, nested radii, consistent icon
  weight, comfortable targets, visible focus, dark mode drawn rather than
  inverted.
- **Spend boldness in one place.** Before calling a screen done, remove one thing
  that does not serve the question.

## 3. Render and look

```sh
node <this skill's directory>/scripts/shoot.cjs <mock.html>
```

It drives the Chrome already on the machine and captures every `data-view` in
light and dark, twice: once as a full page for presenting, and once cut into
screen-height captures at full size (`…-screen1.png`, `…-screen2.png`, …) for
looking. It reports overflow, broken images, script errors and views the
switcher fails to open. Use `--run` to click something first, `--width` for a
web product's narrowest layout, and `--help` for the rest.

Open every screen capture yourself, at full size. A clean exit, a subagent's
report, or a full page shrunk to fit is not a look. Fix clipped text, wrapped
toolbars, misaligned edges, cramped spacing, totals that do not add up and weak
dark-mode contrast, then capture again. Walk each main task through the mock and
count the clicks for the Compare table. When the design claims something
measurable ("the rail fits one screen"), measure it and report the number.

The round is ready when you would not change anything on a second look at each
screen.

## 4. Present

Show each direction's render inline, followed by its summary, Wins, Breaks and
Needs. Link the interactive file, and show it in the thread if the harness can.
Then:

- The recommendation, and what it borrows from the others. Click counts inform
  it; they do not decide it.
- What is invented or unchecked, and the widths and themes you rendered.
- Numbered questions for decisions that are the owner's, so they can answer
  "1. Yes 2. …".

## 5. Converge, one round per reply

The owner usually answers with a blend ("meld A, B and D"), a new requirement, or
a complaint about feel ("the cards feel bolted on"). Each reply is one round, in
the next numbered file. If they want more ideas instead, draw a fresh set of
directions.

- **Blend into one idea.** Work out the single model that makes the parts belong
  together (one record per saved view, shown in three places) and redraw the
  screens around it.
- **Answer a complaint about feel in the structure.** Change what the screen is
  made of, then check every screen for the same problem.
- **Research what the round now depends on**, down to component behaviour. A
  pinned totals row turned out to need a change to the shared table component,
  which then needed sign-off.
- **Draw what the main view hides**: empty, loading, offline, failed, stale, long
  content.
- **Organise the file around the chosen design**, with a view each for main
  screens, flows, states, then Build and decisions. That last view lists what can
  be built now, what waits on something, each departure from the design system
  with both values, what changed since the last round, and what is still invented
  or unchecked.

Capture and look again, then present what changed, where each of the owner's
answers landed, and the next numbered questions.

## 6. Sign off

The exploration ends when the owner approves a specific round. "Looks good, but
move the filters" is another round. Answers that come with the approval get
folded into a final numbered file. Then follow [the archive steps](references/rounds.md)
and return the path. Building it is a separate request.

## Delegating a round

Building a mock can go to a subagent; judging it cannot. Brief it with the
owner's request verbatim, the four things from step 1, the read-only and scratch
rules, the files to read first (screens, screenshots, neighbouring screens,
design docs, tokens, this skill), the previous round's file, and exact output
paths. Ask back for the paths, a few lines per direction or change,
measurements, invented values and anything unverified. Open the screen captures
yourself before showing the owner.
