# Sequence Verifiable Units

Multi-step work: sweeps, migrations, runs of similar edits, and how commits
and PRs stack. Each unit goes known-good state, one change, check, proceed.
Run the per-unit check even when a tool made the edit. Deliver in the order
that proves the work: failing test before fix, subtraction before reshape,
baseline before treatment. Each commit stands on its own.
