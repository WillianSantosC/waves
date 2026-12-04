# Changelog

Written by [release-please](https://github.com/googleapis/release-please) from the Conventional Commits on `main`; entries are not edited by hand. Versions follow semver for the pack's behavior, and the commit type sets the bump:

| Commit | Bump | For |
|---|---|---|
| `feat:` | minor | a new gate, rule, playbook or script |
| `fix:` | patch | a correction that keeps the rules |
| `feat!:` or a `BREAKING CHANGE:` footer | major | a removed or reversed rule |

To release: merge the open `chore(main): release X.Y.Z` PR. Merging it tags `vX.Y.Z`, publishes the GitHub Release with these notes and updates this file. Config: `release-please-config.json`; current version: `.release-please-manifest.json`.

## [0.4.0](https://github.com/WillianSantosC/waves/compare/v0.3.0...v0.4.0) (2026-12-04)


### Features

* **principles:** enforce rules with checks before writing prose ([d3fdc48](https://github.com/WillianSantosC/waves/commit/d3fdc48d02a6f5317752ba94a25342464fb2a80d))
* **principles:** enforce rules with checks before writing prose ([fa3dda1](https://github.com/WillianSantosC/waves/commit/fa3dda1444cd8b2eae0a3216e599e5ca761d7c65))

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
