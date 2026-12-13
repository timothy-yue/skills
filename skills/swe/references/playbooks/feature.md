# Feature

1. Trace the affected subsystem.
2. Name the data shape and its organizing structure before any logic
   (**Foundational Thinking**, **Model the Domain**). Settle interfaces
   across function and package boundaries. When two designs stay viable,
   settle the choice with a [Prototype](prototype.md) before building.
3. Write the throughput checkpoint into the ledger, one line each. A line
   that doesn't apply reads `n/a: <reason>`.
   - **Blocking first steps** that run before any fan-out.
   - **Independent workstreams**: disjoint files, services or layers that
     run in parallel.
   - **Shared mutable state**: split the target first (**Separate Before
     Serializing Shared State**). Serialize only for a real invariant.
   - **Smallest safe decomposition**: if one worker is best, say why.
4. Brief each worker with file paths, the named data shape and its **Done
   when** checks. Coupled code goes to one owner. Port a shared-primitive
   change to every consumer and verify each.
5. Verify on the matching surface.
6. Shape history into small ordered commits that each pass their checks
   (**Sequence Verifiable Units**). Stack follow-ups. Then
   [Opening a PR](opening-a-pr.md), if authorized.

**Reply:** what you built, the choices and why (a table for alternatives),
the throughput checkpoint and open decisions.
