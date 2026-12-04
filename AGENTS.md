# Working on waves

This repo is a skill pack, not software. Everything lives in `skills/waves/`; the router is `SKILL.md`.

- Grow from evidence: a new playbook, rule or template field needs a real run where its absence cost something (`playbooks/reflect.md`, rung 5). Prefer editing an existing line to adding one.
- Each meaning lives in one file; others point to it. Commands of an external tool live in that tool's own guide, and the adapter points to it.
- Keep `SKILL.md` under 150 lines and each playbook under 40; disclose detail behind a pointer instead.
- Write for agents: positive instructions, leading words reused across files (goal, evidence, red, matching surface, brief, report), every step ending in a checkable done-condition.
- Run `scripts/check.sh` (CI runs it too): it enforces the size limits and that every pointer resolves.
- Validate a change by running the tasks in `evals/README.md` with `/waves` and comparing against the previous behavior; record the result in the PR. The PR's Conventional Commits type sets the next release; `CHANGELOG.md` says which type bumps what, and release-please writes the entry.
