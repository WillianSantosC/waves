# Adapter: native

For any harness without an orchestration CLI (Claude Code, Codex, T3, Cursor). Uses the harness's own subagent tool and plain `git worktree`. Everything is visible in the chat instead of a UI.

## Operations

| Operation | Native |
|---|---|
| Start a run | the todo list: one item per plan task, dependencies noted inline (`T3 ← T1`) |
| Link the issue | issue key in the branch name and PR body |
| Tracker access | the tracker's MCP; without one, tracker reads and updates are handed to the operator |
| Create a task | a brief file per task from `templates/task-brief.md`, kept in the session scratch directory |
| Ready tasks | todo items whose dependencies are done |
| Start a worker | the harness's subagent tool with the brief as prompt, an explicit model per SKILL.md §5, in the background when the harness supports it |
| Plan gate | present the plan in chat and end your turn; the operator's reply resolves it |
| Worker asks | subagents cannot ask mid-run: the brief says to stop and report `blocked` with the question; you answer and start a fresh worker with the answer added |
| Steer a worker | a fresh worker with the amended brief |
| Worker done | the subagent's final message, in `templates/report.md` format |

## Placement

Every work branch starts from a fresh integration branch (SKILL.md §1): `git fetch origin <integration>`, then branch from `origin/<integration>` with the name SKILL.md §1 resolved.

- **Simple:** current checkout, on its new work branch.
- **Standard:** one work branch; a worktree only if the operator's checkout must stay free.
- **Orchestrated:** a worktree per parallel task. Use the harness's isolation option when it has one; otherwise `git worktree add ../<repo>-<task-id> -b "<PR branch>-<task-id>" "<PR branch>"` and give the worker that absolute path. The PR branch is created from `origin/<integration>` first and holds the committed contract task (T0), so every task starts from the contracts. Install dependencies per the project's setup before starting it. Remove worktrees with `git worktree remove` after integration.
- **Check runner:** give it the worker's worktree path (or branch, checked out read-only) so it re-runs against exactly what the worker produced.

## Cleanup

Operations for `playbooks/cleanup.md`:

- **List:** `git worktree list --porcelain`; merged branches with `git branch --merged origin/<integration>`; size with `du -sh <path>`.
- **Remove:** `git worktree remove <path>` (it refuses a dirty tree; `--force` needs the operator's yes for that row), then `git worktree prune`. Branches stay; delete one only when merged and approved.
- **Processes:** stop the ones in the resource record by PID or their own stop command (`docker compose down` for containers the run started).

## Models

Pass the role alias (`haiku`, `sonnet`, `opus`) as the subagent model. When the harness cannot set effort, the model alone decides; when it cannot set a model at all, say so once and continue.

## Review

Without a review bot wired to PR webhooks, the PR is reviewed by the operator's configured reviewer (a GitHub app, CI, or a human). If none exists, run the spec check (`playbooks/feature.md` step 9) and say in the PR that no independent review ran.
