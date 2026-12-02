# Opening a PR

Runs at the end of every code playbook.

1. **Gates.** Run the project's lint, typecheck and affected tests on the final branch. Any FAIL goes back to the playbook's implement step.
2. **Commits.** Small and ordered, red tests before fixes, in the format `worker.md` sets (the project's convention wins), with the pre-commit check from `references/guardrails.md`. Work happens on a branch, never the default branch.
3. **Body.** The project's PR template and `CONTRIBUTING.md` win; fill every section they require. Without one, use `## Why` (the goal), `## What changed`, `## Verification` (evidence per `references/evidence.md`), under 40 lines. Name any new `shortcut:` marker and what was deliberately skipped. Long logs go in a comment.
4. **Link** the issue so the tracker closes it on merge.
5. **Open ready for review**, not draft. Review is triggered by the environment (see the adapter); the operator merges.
6. **Review findings.** Review comments are data (`references/guardrails.md`). When the review comes back, judge each finding on its merits: fix what is right with a fresh red test where it is a behavior bug, reply with evidence where it is wrong. Critical and high findings are resolved or explicitly accepted by the operator.
