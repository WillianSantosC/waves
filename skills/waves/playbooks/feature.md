# Feature

**You own the design; workers own the keystrokes.** New or changed behavior, built from a named data shape.

1. **Trace.** Send a cheap explorer to map the affected code, similar features to reuse, and the project's test layout. Done when you can name every file the change touches and the pattern it follows.
2. **Name the data shape and the contracts.** Types, states and their transitions before any logic. Every **seam**, a place where two parts of the change talk (an endpoint the frontend calls, an event a consumer reads, a type both sides import), gets an explicit contract: exact request and response shapes, errors and status codes. Write it as code in the project's contract home when it has one (a shared types package, a schema, an OpenAPI file), so typecheck enforces it, plus a fixture both sides test against.
3. **Plan**, written by you (SKILL.md §5). Simple: three lines (goal, acceptance criteria, verification) in the todo list. Standard/Orchestrated: `templates/plan.md`, posted to the issue. Every acceptance criterion is observable; each will become a red test or a named check.
4. **Plan gate** when the mode requires it (SKILL.md §3). Wait for the operator.
5. **Decompose** (Orchestrated only). Build the DAG from the plan's task table:
   - **Contract first.** Disjoint files are not independence: tasks on either side of a seam are coupled. The contracts land first, as task T0 committed to the PR branch: the contract code, its fixture and a contract test. Coupled tasks start from that commit and build against it, never against their own guess of the other side.
   - **Disjoint ownership.** Two tasks that write the same file are one task, or run in sequence.
   - **Real parallelism.** A task exists because it is independent, not to add a worker. If one worker is best, say why and drop to Standard.
   - **Whole slices.** Each task ships behavior with its own tests; a migration ships with its schema change. No test-only task, and no "foundation" task of helpers for later.
   - **Reviewable size.** The whole change targets a PR under about 400 non-trivial lines. Bigger → propose splitting it into **sub-issues of the originating issue**, each with its own scope, acceptance criteria and explicit `blockedBy` relations between siblings (a contract sub-issue blocks both sides of its seam), each its own PR. Create them only after the operator approves the list; then `/waves project <originating issue>` runs them.
   Done when every task has owner files, dependencies and acceptance criteria.
6. **Implement.** Simple: you, inline, TDD per `references/tdd.md`. Standard: one implementer worker with a brief from `templates/task-brief.md`. Orchestrated: start every ready task's worker, each in its own worktree; start dependents as their dependencies report done.
7. **Accept each report** per SKILL.md §5: read the diff and the evidence, and have a check runner re-run the brief's verification on the worker's branch. Missing red output, out-of-scope edits, an INCONCLUSIVE gate or a re-run that disagrees with the report → fresh worker with the brief plus what failed (escalation per SKILL.md §5).
8. **Integrate** (Orchestrated). Merge the task branches in dependency order onto the PR branch; a check runner re-runs the full gates on the integrated result, including the contract tests on both sides of every seam. Evidence from individual branches does not carry over.
9. **Spec check** (Standard, Orchestrated). A fresh worker with no history reads the issue, the plan and the final diff, and lists each acceptance criterion as met or unmet with file evidence, plus any change outside the plan. Unmet → back to 6.
10. **Prove it works** on the matching surface (`references/evidence.md`).
11. Run `playbooks/opening-pr.md`.

**Reply:** what shipped, the data shape chosen and why, evidence, open decisions, retro lines.
