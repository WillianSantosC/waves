# Feature

**You own the design; workers own the keystrokes.** New or changed behavior, built from a named data shape.

1. **Trace.** Send a cheap explorer to map the affected code, similar features to reuse, and the project's test layout. Done when you can name every file the change touches and the pattern it follows.
2. **Name the data shape.** Types, states and their transitions before any logic. If the change crosses a module boundary, write the contract first.
3. **Plan**, written by you (SKILL.md §5). Simple: three lines (goal, acceptance criteria, verification) in the todo list. Standard/Orchestrated: `templates/plan.md`, posted to the issue. Every acceptance criterion is observable; each will become a red test or a named check.
4. **Plan gate** when the mode requires it (SKILL.md §3). Wait for the operator.
5. **Decompose** (Orchestrated only). Build the DAG from the plan's task table:
   - **Blocking first.** Shared contracts, types and schemas land as their own first task; dependents start after it.
   - **Disjoint ownership.** Two tasks that write the same file are one task, or run in sequence.
   - **Real parallelism.** A task exists because it is independent, not to add a worker. If one worker is best, say why and drop to Standard.
   - **Whole slices.** Each task ships behavior with its own tests; a migration ships with its schema change. No test-only task, and no "foundation" task of helpers for later.
   - **Reviewable size.** The whole change targets a PR under about 400 non-trivial lines. Bigger → propose splitting it into separate issues with explicit `blockedBy` relations, each its own PR, instead of one oversized PR.
   Done when every task has owner files, dependencies and acceptance criteria.
6. **Implement.** Simple: you, inline, TDD per `references/tdd.md`. Standard: one implementer worker with a brief from `templates/task-brief.md`. Orchestrated: start every ready task's worker, each in its own worktree; start dependents as their dependencies report done.
7. **Accept each report** per SKILL.md §5: read the diff and the evidence, and have a check runner re-run the brief's verification on the worker's branch. Missing red output, out-of-scope edits, an INCONCLUSIVE gate or a re-run that disagrees with the report → fresh worker with the brief plus what failed (escalation per SKILL.md §5).
8. **Integrate** (Orchestrated). Merge the task branches in dependency order onto one branch; a check runner re-runs the full gates on the integrated result. Evidence from individual branches does not carry over.
9. **Spec check** (Standard, Orchestrated). A fresh worker with no history reads the issue, the plan and the final diff, and lists each acceptance criterion as met or unmet with file evidence, plus any change outside the plan. Unmet → back to 6.
10. **Prove it works** on the matching surface (`references/evidence.md`).
11. Run `playbooks/opening-pr.md`.

**Reply:** what shipped, the data shape chosen and why, evidence, open decisions, retro lines.
