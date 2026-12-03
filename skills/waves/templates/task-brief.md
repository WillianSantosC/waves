Read <abs-path-to-waves>/worker.md before anything else.

**Goal:** <the overall goal, one line>
**Task:** <ID> <the outcome this worker delivers>

**Scope:** <files or modules this worker may change; everything else is read-only>
**Spec:** <the task's full requirements, inlined from the issue and plan: problem, expected behavior, out of scope, rollout notes. It is the contract; the worker should not need the tracker to know what to build>
**Context:** <pointers to code: paths to read, existing pattern to follow>
**Contracts:** <interfaces, types or schemas this task must honor; who owns them>
**Depends on:** <task IDs already done, or none. When their code is already on the integration branch, say so: "origin/<branch> already has X from <ID>; reuse it">
**Branch:** <branch name> from `origin/<integration branch>`, PR target `<integration branch>`

**Acceptance criteria:**
1. <observable, testable>

**Verification:** <exact commands and the surface to check; TDD exemption if any, with reason>
**Deliverable:** <branch name / commits / report>, report per templates/report.md
