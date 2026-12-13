# Refactoring

The structure changes and the behavior holds. If the work surfaces a bug or
a missing feature, split it out and ship the structural change first. A
redesign that changes behavior is a Feature.

1. Pin the behavior before any structure moves: a characterization test,
   snapshot or equivalence harness. Type checks and lint are not a pin.
2. Name the target shape: the module layout, types and call graph you would
   build today (**Redesign from First Principles**, **Model the Domain**).
   The reshape must delete branches or invalid states.
3. Subtract first: dead code, one-caller wrappers, redundant validators,
   orphan references (**Subtract Before You Add**). Ship the smallest change
   that reaches the target (**Laziness Protocol**).
4. Move in small steps that each keep the pin green. For an API reshape,
   migrate every caller and delete the old API in the same wave (**Migrate
   Callers Then Delete Legacy APIs**). Check every rename against strings,
   docs and back-references.
5. Prove behavior is unchanged on the real artifact: the pin, plus an
   old-versus-new output diff or a smoke run on the matching surface for
   larger reshapes.
6. Keep the change only if it lowers reader load somewhere (**Minimize
   Reader Load**). Otherwise revert it.
7. Commit in order: subtraction, reshape, follow-on cleanup. Then
   [Opening a PR](opening-a-pr.md), if authorized.

**Reply:** the structure that changed, the pin, the equivalence proof, the
reader-load delta and what was reverted.
