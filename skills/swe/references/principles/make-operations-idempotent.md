# Make Operations Idempotent

Commands, lifecycle steps or loops that run amid crashes and retries. Derive
each step from the state that exists: read it, compare it to the goal, apply
the difference. Make anything a run leaves behind (locks, temp files, claimed
jobs) recognizably stale to the next run. Write to a temp path and rename into
place. The test: what happens if it runs twice, or crashed at every point?
