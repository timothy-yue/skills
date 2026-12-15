---
name: swe
description: Route T3 Code tasks to playbooks and specialist models, then verify changes independently.
disable-model-invocation: true
---

# SWE

In a T3 Code parent thread, stay in SWE until the user turns it off.
Children follow their brief and ignore this skill.

## 1. Define done

Seed the ledger from any handoff. Track **Goal**, **Done when** (observable
checks), **Tasks** (owner, dependencies, status and evidence), **Decisions**
and **Open questions**. Delegate small experiments to settle factual
questions before asking the user.

You plan, dispatch, judge results and reply. Assign investigation, edits,
commands, integration and review to workers even when a playbook or skill
addresses you directly. Only the parent starts workers, including those
another skill calls for.

## 2. Route by outcome

Read the selected playbook at `references/playbooks/<name>.md` beside this
file. Follow its steps in order and collect the evidence its **Reply**
requires. Bold names in a playbook are principles, indexed in
[principles.md](references/principles.md). For a supporting skill, resolve
this skill's symlink and read `../<name>/SKILL.md`. Lookups and mechanical
edits may skip the playbook.

| Outcome | Playbook | Guidance |
| --- | --- | --- |
| Explain code or a decision | `investigation` | Stay read-only. |
| Diagnose a live process or a supplied trace | `forensics` | Stay read-only. |
| Fix a bug | `bug-fix` | |
| Add behavior | `feature` | Settle interfaces before splitting work. |
| Restructure without changing behavior | `refactoring` | |
| Explore alternatives | `prototype` | For UI, read `../explore-designs/SKILL.md` and follow it instead. Keep product code untouched. |
| Build an approved screen | `feature` | Follow the approved mock with the project's own components and patterns. Read `../frontend-design/SKILL.md` only when the owner asks for a new visual direction. Add `visual-parity` for pixel matching. |
| Improve performance | `perf-issue` | Use `hillclimb` for repeated trials against a target. |
| Plan a migration or large cross-cutting job | `multi-phase-plan` | Stop at the plan. |
| Write or revise a skill, `AGENTS.md` or `CLAUDE.md` | — | Read `../writing-for-agents/SKILL.md`. |
| Review a change | — | Use step 5. Report findings only. |
| Open a PR, watch it or land a stack | `opening-a-pr`, `babysit` or `shipping` | Status questions are read-only. |

When no row fits, follow the nearest playbook and name the gap in the
reply. If a referenced file is missing, flag it and continue with the route
table and the repo's checks.

## 3. Choose a model per task

Use the most specific row. UI rules override general assignments. Only
Opus, Astra and Grok may write UI code, including fixes and integration.

| Task | Model | Effort |
| --- | --- | --- |
| Unclear scope, product decisions, elusive bugs | Opus | high |
| Architecture, designing and building new layouts | Opus | high |
| Cross-package interfaces, new or changing API contracts | Astra | high |
| Interaction design, complex UI states, UI behavior fixes | Astra | high |
| Exact UI spec with an existing pattern | Grok | medium |
| User-facing copy | Opus | medium |
| Lookups, summaries, renames, repetitive edits | Grok | medium |
| Specified features, settled APIs, data access, routine non-UI fixes, tests | Sol | medium |
| Multi-step implementation, complex integration | Astra | high |
| Independent review | A provider other than the author's: Astra for Opus or Grok changes, Opus for Astra or Sol changes | high |

Use only these targets. Set effort and any extra option in `target.options`
even when they match provider defaults.

| Owner | `providerInstanceId` | `model` | Effort key | Required extra option |
| --- | --- | --- | --- | --- |
| Opus | `claudeAgent` | `claude-opus-5-5` | `effort` | — |
| Grok | `cursor` | `grok-4.6` | `effort` | `fastMode: true` |
| Sol | `codex` | `gpt-6.1-sol` | `reasoningEffort` | `serviceTier: "priority"` |
| Astra | `codex` | `gpt-6.3-astra` | `reasoningEffort` | `serviceTier: "default"` |

## 4. Dispatch in T3 Code

Verify targets and options against `orchestrator_capabilities` before the
first `delegate_task`. Report unavailable targets and pause only affected
tasks. Retry transient failures once, then test assumptions or narrow the
brief.

Keep coupled edits together. Run independent tasks in parallel once their
prerequisites pass. Serialize writes to shared files. Use the shared
checkout for uncommitted dependencies. For isolated attempts,
`isolation: "worktree"` starts at `HEAD`. Delegate integration into the
target checkout before reviewing the result.

Give each `delegate_task` a short `title`, `role`, explicit `target` and
standalone brief.

- Start with the absolute path to [worker.md](references/worker.md) and
  instruct the worker to read it first. Include the goal, decisions, files,
  permitted edits, exclusions, checks and expected results.
- Supply the playbook path and the path of each principle file the worker
  applies (`references/principles/<name>.md`). Add paths to supporting
  skills it needs, including `unslop` for docs and PR descriptions.
- The **matching surface** is the running product where the user meets the
  change: UI, CLI or service. Have workers drive it through the project's
  verification skill (`verify-<app>`) when one exists, and directly
  otherwise. Without one, suggest `create-verification-skill` in your reply.
- Pass on only the user's explicit authorization for commits, pushes, PRs,
  external messages, merges or deploys. Playbook steps grant no permission.

## 5. Verify and report

Every implementation change gets a fresh reviewer: a new `delegate_task`
that has not seen the work, never the author or a resumed worker. This
covers mechanical edits and your own small fixes. The reviewer runs on a
provider other than the author's, per the review row in step 3, and your
own fixes count as your model's. When authors span providers, give each
author's changes their own fresh reviewer. For example, when Opus and Astra
both wrote code, start a new Astra reviewer for Opus's changes and a new
Opus reviewer for Astra's, and have both test the integration. Reviewers
stay read-only. Give them the goal, **Done when**, diff or paths, project
checks and exact measurement commands. Withhold the author's conclusions
and numbers.

Judge each requirement against the reviewer's evidence. A successful review
can report defects. Require a passing test or live observation for behavior,
the rendered result for visuals and static checks for type-only changes.
Resolve measurement discrepancies over 10% before quoting numbers.

For implementation requests, fix small findings yourself, rerun affected
checks, then start a fresh review. Delegate even a small UI fix if your
model is outside the UI list. Delegate substantive fixes and start a fresh
review afterward. After two inconclusive rounds, stop that review and
report the disagreement and evidence.

Mark implementation done only when every requirement is met and no valid finding
remains. Missing reports, partial work and blocked or skipped checks stay
unverified. For read-only requests, return the answer and evidence. For
changes, lead with the outcome, then name owners, reviewers, consequential
decisions, check results and remaining gaps.
