# waves

A small, self-contained skill pack for rigorous, verified and cost-aware software engineering with AI agents. Inspired by [pstack](https://github.com/cursor/plugins/tree/main/pstack)'s idea that the bottleneck is **trust in the result**, rebuilt to be cheap by default and portable across agent environments.

- **One entry point.** `/waves <task>` picks a playbook (feature, bug fix, refactor, investigation, reflect, cleanup, project) and a mode (Simple, Standard, Orchestrated).
- **Lazy senior.** The least new code that fully solves the task: reuse before writing, skip what nobody asked for, mark known limits with `shortcut:`.
- **Evidence or it didn't happen.** Every task ends with real commands and output on the surface the change affects.
- **TDD by default.** Red → green → refactor; the red test lands before the fix in git history.
- **Cheap by default.** Haiku explores and runs checks, Sonnet implements, Opus plans. A role moves up a model only after two failed runs.
- **Environment-agnostic.** Playbooks speak in operations; adapters map them to Orca's orchestration (tasks, DAGs, gates, worktrees, visible in its UI) or to any harness's native subagents.

## Install

```bash
bunx skills add WillianSantosC/waves      # or: npx skills add WillianSantosC/waves
```

Or copy/symlink `skills/waves` into your agent's skills folder (`~/.agents/skills/`, `~/.claude/skills/`, `.cursor/skills/`, …).

To pin a release instead of the latest commit, clone its tag and symlink from there:

```bash
git clone --branch v0.3.0 https://github.com/WillianSantosC/waves ~/.waves  # x-release-please-version
ln -s ~/.waves/skills/waves ~/.claude/skills/waves
```

Releases and what changed in each: [GitHub Releases](https://github.com/WillianSantosC/waves/releases) and [CHANGELOG.md](CHANGELOG.md).

## Use

```text
/waves fix ENG-123
/waves add JSON export to the watchlist. done = the file downloads and re-imports cleanly
/waves how does session refresh work?
/waves reflect: that took three correction rounds
/waves cleanup
/waves project https://linear.app/<workspace>/project/<project>   # re-run after each merge to advance the waves
```

State what *done* means in the prompt when you can; it becomes the checks the agent must pass.

## Layout

```
skills/waves/
├── SKILL.md         router: start, modes, gates, delegation, model table
├── worker.md        rules every delegated worker reads first
├── principles.md    shared vocabulary for steering
├── playbooks/       feature · bug-fix · refactor · investigation · opening-pr · reflect · cleanup · project
├── references/      tdd · evidence · guardrails
├── templates/       plan · task-brief · report · pull-request
├── scripts/         validate-pr.mjs: checks a PR body against the template (node or bun)
└── adapters/        orca · native
```

Project specifics (verification commands, conventions, PR template) stay in each project's `AGENTS.md` and tooling; the pack reads them, never copies them.

## Credits

Adapted from MIT-licensed work:

- [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan: router + playbooks, worker bootstrap, evidence on the matching surface, principles as vocabulary.
- [ponytail](https://github.com/DietrichGebert/ponytail) by Dietrich Gebert: the lazy senior stance, the reuse ladder, `shortcut:` markers.
- [ship-it](https://github.com/samsantosb/ship-it) by Samuel Santos: guardrails and their precedence, external content as data, one-question-at-a-time clarification.
