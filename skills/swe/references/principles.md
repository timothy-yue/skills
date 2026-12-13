# Engineering principles

Each line names a principle and when it applies. Read the file for each
principle your brief names, and for any other whose trigger you hit.

## Shape

- [Foundational Thinking](principles/foundational-thinking.md): Before writing logic.
- [Model the Domain](principles/model-the-domain.md): Stateful logic, or code that branches a lot or repeats a shape assumption across files.
- [Redesign from First Principles](principles/redesign-from-first-principles.md): Integrating a new requirement into an existing design.
- [Exhaust the Design Space](principles/exhaust-the-design-space.md): A novel interaction or architectural decision with no precedent in the codebase, or a product call that depends on feel.
- [Experience First](principles/experience-first.md): Product, UX or scope tradeoffs.

## Change

- [Subtract Before You Add](principles/subtract-before-you-add.md): Sequencing an addition, refactor or rewrite.
- [Laziness Protocol](principles/laziness-protocol.md): Sizing a diff, or tempted to add an abstraction, layer or threaded flag.
- [Minimize Reader Load](principles/minimize-reader-load.md): Shaping or reviewing code that is hard to trace.
- [Migrate Callers Then Delete Legacy APIs](principles/migrate-callers-then-delete-legacy-apis.md): Introducing a new internal API while old callers exist, and no external user depends on the old one.
- [Outcome-Oriented Execution](principles/outcome-oriented-execution.md): Planned rewrites and migrations with explicit phase boundaries.
- [Build the Lever](principles/build-the-lever.md): Any work beyond a couple of obvious edits.

## Code

- [Boundary Discipline](principles/boundary-discipline.md): Wiring validation, error handling or framework adapters.
- [Type System Discipline](principles/type-system-discipline.md): Designing types or signatures in a typed language.
- [Make Operations Idempotent](principles/make-operations-idempotent.md): Commands, lifecycle steps or loops that run amid crashes and retries.
- [Separate Before Serializing Shared State](principles/separate-before-serializing-shared-state.md): Concurrent actors might write the same file, branch, key or object.

## Proof

- [Prove It Works](principles/prove-it-works.md): Before declaring done.
- [Fix Root Causes](principles/fix-root-causes.md): Debugging.
- [Attack the Premise](principles/attack-the-premise.md): Two or more fixes sharing one premise have failed the same check.
- [Sequence Verifiable Units](principles/sequence-verifiable-units.md): Multi-step work: sweeps, migrations, runs of similar edits, and how commits and PRs stack.
- [Test Behavior, Not Implementation](principles/test-behavior-not-implementation.md): Writing, changing or keeping a test.
- [Explain the Number](principles/explain-the-number.md): Before you measure, and before you trust, report or act on a measured number (speedup, regression, latency, throughput, eval score).
