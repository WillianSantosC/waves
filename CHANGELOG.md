# Changelog

Versions follow semver for the pack's behavior: a new gate, rule or playbook is minor; a removed or reversed one is major. To release: on a `release/X.Y.Z` branch, rename `Unreleased` to the new version with its date and open a `chore: release X.Y.Z` PR; after it merges, `git tag -a vX.Y.Z -m "waves X.Y.Z"` on the merge commit and push the tag (`git push origin vX.Y.Z`).

## 0.3.0 · 2026-12-04

- `scripts/validate-pr.mjs`: PR body check against `templates/pull-request.md` (or a project template), run by `playbooks/opening-pr.md` before opening; template comments state each rule.
- CI uses `actions/checkout@v7`; release steps go through a release PR.

## 0.2.0 · 2026-12-04

- Start gate only for code playbooks, and no question when the project documents the branch.
- Human gates section lists every stop, not "exactly three".
- Tracker- and reviewer-agnostic wording; model ids carry an update rule.
- `scripts/check.sh` in CI: size limits and pointers; `evals/` reference tasks.

## 0.1.0 · 2026-12-03

- Router, modes, playbooks (feature, bug-fix, refactor, investigation, reflect, opening-pr), Orca and native adapters.
- Lazy senior principles and guardrails; opus at medium effort, model before effort.
- Coordinator owns the plan; check runner re-runs without caches.
- Cleanup (run and sweep), PR hand-off without CI, contract-first coupled tasks, project playbook.
