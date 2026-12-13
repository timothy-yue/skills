# Multi-phase plan

The plan is the deliverable. Implement nothing. Write it as a checklist an
owner runs box by box and the user audits from the evidence.

1. When the change is one or two files with an obvious approach, say so and
   stop.
2. Settle open factual questions by [Prototype](prototype.md) first. Ask the
   user only product or preference calls that no run can settle.
3. Write the plan file. Open with what changes, the PRs in landing order and
   the dependency graph: which PRs branch from trunk, which wait on which,
   and the files each may touch. Then give each PR a section holding one
   change with its own evidence (**Sequence Verifiable Units**,
   **Outcome-Oriented Execution**), with boxes for its dependencies, files,
   change, visible result and verification.
4. Give every PR unit, live and perf boxes, each checked or marked
   `n/a: <reason>`. A live box drives the matching surface with a concrete
   scenario and a pass predicate. A perf box names the metric, the probe,
   the trunk baseline measured first and the number that fails. A PR that
   changes an interaction waits for the user's review before merge.
5. Return the plan path and stop.

**Reply:** the plan path, the PRs with their dependencies, the review-gated
set and what stays unproven.
