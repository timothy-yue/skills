---
name: implement-design
description: Hand an approved UI mock to a new orchestrator thread for implementation and independent review.
disable-model-invocation: true
---

# Implement design

Prepare the handoff here. A fresh top-level thread keeps rejected designs
out of the build and leaves this thread available for exploration.
Subagents ignore the `orchestrator` role.

## 1. Identify the approved design

Read the exploration in this conversation or the owner's archive, starting
with `handoff.md` if present. Match the owner's approval to one HTML revision
**and** direction. If approval is ambiguous, missing or conditional on
further changes, ask which version to build before proceeding.

Check that all rounds are archived outside the repo and that the approved
view matches current light and dark captures. If anything is missing or
stale, resolve this skill's symlink and follow the
[round archive and capture instructions](../explore-designs/references/rounds.md).
The build must be able to open the approved view from the archive alone.

## 2. Resolve blockers

- Ask the owner numbered questions now if an answer changes which tasks
  exist or what must happen first. Defer only decisions that allow a
  reversible default without rework.
- Turn each factual assumption into a check ahead of its first dependent
  task, such as confirming that an endpoint returns a field.
- Default to the exploration's checkout and branch. Honor a requested branch
  or worktree, using the same base unless the owner specifies another.
  Flag required uncommitted changes before launching a fresh worktree,
  which starts from a commit.

## 3. Complete the handoff

Finish `handoff.md` in the archive. Use absolute paths for reference files
and paths relative to the target checkout for code so a new worktree edits
its own copy. Use the orchestrator's ledger headings below. Leave model
selection and worker briefs to the build thread.

```markdown
# <Subject> implementation handoff

## Goal
<Verbatim request and one sentence describing the approved result.>

## Source
- <Approved HTML path, round, direction and steps to select it.>
- <Matching light and dark PNG paths with viewport sizes.>
- <Target repository, checkout or requested base, branch and screen files.>

## Scope
- Build now — <each approved region by heading or selector>
- Not now — <each excluded region and what it waits on>

## Done when
- <Exact project check commands and expected results.>
- <One observable check per in-scope interaction and drawn state.>
- <Compare running app screenshots side by side with the approved renders
  at matching widths in both themes. Fix or list every difference.>
- <Confirm every excluded region stayed out of the change.>

## Tasks
1. <Region or assumption, prerequisites, likely files and independent check.>

## Decisions
- <Owner decisions and reasons, including shared controls and rejected options.>
- Build with project components and tokens. Use the mock for layout,
  content, states and behavior. Keep its HTML and CSS out of product code.
- <For each deviation, give mock and system values. Use the system value
  unless the owner approved the exception.>
- <List invented sample values to keep out of production.>

## Open questions
- <Deferred owner decision and safe default.>
```

Account for every region exactly once. Keep tagged plans and dashed
speculation under **Not now** unless the owner explicitly included them.
Exclude the mock's switcher and notes. Order tasks by dependency, from
assumption checks through approved shared controls, structure, sections
and hidden states to the final visual comparison. Check that every
**Build now** item has a task and a **Done when** check.

## 4. Launch the build

Check for `../orchestrator/SKILL.md` beside the installed skill. If the
build thread cannot read it, stop and return the handoff with the missing
prerequisite. Start the message with the harness's explicit invocation, such as
`$orchestrator` in Codex or `/orchestrator` in Claude Code.

```text
<invocation>

Act as the orchestrator for this build. If the skill didn't load, read
<absolute path to orchestrator/SKILL.md> and follow it.

Read <absolute path to handoff.md>, adopt it as your ledger and restate it
to the owner. Implement only “Build now” in dependency order. Treat the
archive as read-only and use only the approved direction as the spec.

Give every implementer and reviewer the handoff, mock and render paths
and the steps to select the approved direction. Have reviewers compare
the running screen against the approved renders in both themes.
```

In T3 Code use `t3_thread_launch` with a title and the completed message.
Inherit model and modes. The default checkout is the project root. Use
`workspaceStrategy` to bind an existing worktree or create a requested one
from the agreed base. Elsewhere start a new session in the target project.
If the harness cannot start one, give the owner the completed message in a
code block to paste into a new thread.

## 5. Hand back

Verify the thread started in the intended checkout. Return its link, the
handoff path, build location and deferred questions. Leave implementation,
review and progress reports to that thread. Treat later design changes
here as a new exploration round and update the handoff after approval.
