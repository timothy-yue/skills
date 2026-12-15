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
- **The screens today.** Their code, screenshots in both themes, and how
  neighbouring screens already solve this.
- **The design system.** Design docs, actual token values for both themes, and
  the existing controls.
- **The data.** The types, limits and behaviour the feature would sit on. Cite
  `file:line`. Where the code contradicts the request, that is often the most
  valuable thing a round finds, so lead the presentation with it.

Then write down four things:

- **The question** the round answers, in one line. For adding shopping to a
  travel app it was *Where does "buy this" live?*
- **The example**: one concrete case from the owner's request ("a specific Miffy
  toy from a specific shop"). It runs through every direction, so they compare
  like for like. If the request has none, take a real one from the product's data.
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

Each direction is a different answer to the question: where things live, what is
always visible, what costs a tap. Two directions that differ only in styling are
one direction. Name each for its answer ("On the shop", "One list", "The thing is
the save", "Errands on the day"), and take each idea far enough that the owner
could fall for it. At least one should question an assumption in today's design.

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
- **A storyboard per direction.** A one-sentence summary, then three to five full
  screens in a row, following the example through the main tasks: where it
  appears, where it is added or edited, where it gets used. Phones are 375px
  wide, four across a 1600px page. Web screens are the product's content width
  inside a hint of its shell, stacked. Under each screen, a caption says why it
  is this way and what it reuses from today.
- **Notes per direction.** What it is, **Wins**, **Breaks**, and **Needs** (what
  must be built or signed off). Breaks name a real situation it fails:
  *"Matcha Kit Kats from any konbini" has no shop to hang on.*
- **Compare.** A table whose rows are the owner's situations, in their words
  ("What's left before we fly home"), plus taps per main task, new shared
  controls and build size. Then one recommendation, usually a blend: which
  direction to start from and what to borrow from each of the others.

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

The owner's standard is refined and immersive, with every detail sweated. Work
like the product's own lead designer on the version that ships. When the look is
locked, reach this with the system's own tokens and controls.

- **Content sits on the screen itself.** Group with type, space, alignment and
  hairlines. A raised surface means something floats: a sheet, a tab bar, the one
  active item.
- **The subject fills the screen.** Let the map, photo or main object run edge to
  edge, under the status bar, with the controls resting on it.
- **Form comes from the subject.** A bill reads as a receipt, an order as a
  kitchen ticket, repeat visits as a tally. Look for the object people already
  use for this job.
- **One loud thing per screen**, usually the number, name or photo they came for.
  Everything else steps back through size and tone.
- **Type does the hierarchy.** Few sizes, clearly apart, with tabular figures
  wherever numbers line up.
- **Colour carries meaning**: state, owner, urgency, the main action.
- **Copy is design.** Name things as people say them, label a button with what
  happens, and have empty and error screens offer the next step.
- **The small things agree.** Shared left edges, nested radii, consistent icon
  weight, comfortable tap targets, dark mode drawn rather than inverted.

## 3. Render and look

```sh
node <this skill's directory>/scripts/shoot.cjs <mock.html>
```

It drives the Chrome already on the machine, captures every `data-view` in light
and dark, and reports overflow, broken images, script errors and views the
switcher fails to open. Use `--run` to click something first, `--width` for a web
product's narrowest layout, and `--help` for the rest.

Open every PNG yourself; a clean exit or a subagent's report is not a look. Fix
clipped text, wrapped rows, misaligned edges, cramped spacing and weak dark-mode
contrast, then capture again. Walk each main task through the mock and count the
taps for the Compare table. When the design claims something measurable ("the
rail fits one screen"), measure it and report the number.

The round is ready when you would not change anything on a second look at each
render.

## 4. Present

Show each direction's render inline, followed by its summary, Wins, Breaks and
Needs. Link the interactive file, and show it in the thread if the harness can.
Then:

- The recommendation, and what it borrows from the others. Tap counts inform it;
  they do not decide it.
- What is invented or unchecked, and the widths and themes you rendered.
- Numbered questions for decisions that are the owner's, so they can answer
  "1. Yes 2. …".

## 5. Converge, one round per reply

The owner usually answers with a blend ("meld A, B and D"), a new requirement, or
a complaint about feel ("the cards feel bolted on"). Each reply is one round, in
the next numbered file. If they want more ideas instead, draw a fresh set of
directions.

- **Blend into one idea.** Work out the single model that makes the parts belong
  together (one record per thing to buy, shown in three places) and redraw the
  screens around it.
- **Answer a complaint about feel in the structure.** Change what the screen is
  made of, then check every screen for the same problem.
- **Research what the round now depends on**, down to component behaviour. A list
  inside a stop card broke drag-to-reorder, which assumed equal heights.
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
rules, the files to read first (screens, screenshots, design docs, tokens, this
skill), the previous round's file, and exact output paths. Ask back for the
paths, a few lines per direction or change, measurements, invented values and
anything unverified. Open the renders yourself before showing the owner.
