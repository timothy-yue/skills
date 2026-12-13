# Opening a PR

Runs at the end of a code playbook when the user has authorized a PR.

1. Work on a branch or worktree off trunk holding only this change. Shape
   history into small landable commits. Strip debug output, leftover
   scaffolding and comments that narrate the change.
2. When the diff touches shared code or a public interface, run
   `blast-radius` on it and carry the result into the body.
3. Title: `type(scope): subject`, naming the real symbol that carries the
   change.
4. Body: a one-minute read under 40 lines with these `##` headings in order,
   empty ones dropped: `Why`, `What changed`, `Scope`, `Tradeoffs` (only
   rejected alternatives a reviewer would ask about), `Blast Radius`,
   `Verification`. Link long logs and tables from a PR comment or file.
   Apply `unslop`.
5. Stack follow-ups by base branch. Open the PR ready for review, not as a
   draft. Opening a PR does not start [Babysit](babysit.md).
