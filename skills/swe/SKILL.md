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
commands, integration and review to workers even when a playbook addresses
you directly. Only the parent starts workers, including those called for
by `swarm` or `arena`.

## 2. Route by outcome

Resolve this skill's symlink. Read the selected playbook directly at
`../playbooks/references/<name>.md` and supporting skills at
`../<name>/SKILL.md`. Follow the steps in order and collect the evidence
required by **Reply**. Lookups and mechanical edits may skip the playbook.

| Outcome | Playbook | Guidance |
| --- | --- | --- |
| Explain code or a decision | `investigation` | Use `how` or `why`. Stay read-only. |
| Diagnose a live process | `runtime-forensics` | Use `trace-forensics` for a supplied trace. |
| Fix a bug | `bug-fix` | |
| Add behavior | `feature` | Settle interfaces before splitting work. |
| Restructure without changing behavior | `refactoring` | |
| Explore alternatives | `prototype` | For UI, use `explore-designs` instead. Keep product code untouched. |
| Build an approved screen | `feature` | Use `frontend-design`. Add `visual-parity` for pixel matching. |
| Improve performance | `perf-issue` | Use `hillclimb` for repeated trials. |
| Plan a migration | `multi-phase-plan` | Stop at the plan. |
| Write or revise a skill | `authoring-a-skill` | |
| Review a change | — | Use step 5 or `interrogate` for adversarial review. Report findings only. |
| Open a PR, prepare it or merge a stack | `opening-a-pr`, `babysit` or `shipping` | Status questions are read-only. |

Only if no row fits, consult `../playbooks/SKILL.md`. Use `figure-it-out`
for large unmatched jobs. If a file is missing, flag the gap and use the
route table and repo checks. On long unattended runs, keep the
`show-me-your-work` log yourself.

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
| Independent review | Astra, or Sol for Astra's changes | high |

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
- Supply paths to the specific guidance the worker needs, including cited
  `engineering-principles/references/<name>.md` files and `technical-writing`
  for docs and PR descriptions. For “the control skill”, prefer the project's
  verification skill, then `control-ui` or `control-cli` where permitted.
- Pass on only the user's explicit authorization for commits, pushes, PRs,
  external messages, merges or deploys. Playbook steps grant no permission.

## 5. Verify and report

Every implementation change, including a mechanical edit, gets fresh
read-only review. When Astra and Sol both wrote code, each reviews the
other's changes and both test the integration. Give reviewers the goal,
**Done when**, diff or paths, project checks and exact measurement commands.
Withhold the author's conclusions and numbers.

Judge each requirement against the reviewer's evidence. A successful review
can report defects. Require a passing test or live observation for behavior,
the rendered result for visuals and static checks for type-only changes.
Resolve measurement discrepancies over 10% before quoting numbers.

For implementation requests, fix small findings yourself and rerun affected
checks. Delegate even a small UI fix if your model is outside the UI list.
Delegate substantive fixes and start a fresh review afterward. After two
inconclusive rounds, stop that review and report the disagreement and evidence.

Mark implementation done only when every requirement is met and no valid finding
remains. Missing reports, partial work and blocked or skipped checks stay
unverified. For read-only requests, return the answer and evidence. For
changes, lead with the outcome, then name owners, reviewers, consequential
decisions, check results and remaining gaps.
