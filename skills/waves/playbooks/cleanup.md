# Cleanup

**Leave the machine as you found it.** Worktrees, build output (`target/`, `node_modules/`, `.next/`, `dist/`) and stray processes pile up across runs until disk and memory run out. Two scopes:

## Run scope: before every final reply

Works from the run's resource record (SKILL.md §5), so it touches only what this run created.

1. **Processes.** Stop every dev server, watcher, container or test database the run started. Done when none of the recorded processes is alive and their ports are free.
2. **Workers.** Release finished workers per the adapter; keep any the operator asked to keep open.
3. **Worktrees.** Remove each task worktree whose work is integrated or pushed and whose tree is clean. Keep the PR's worktree until merge, so review fixes have a home. A worktree with uncommitted changes or unpushed commits stays; list it in the reply.

Build output inside a removed worktree goes with it. Report what was removed and what stayed, in one line each.

## Sweep scope: `/waves cleanup`

For what earlier runs left behind. Report first, act after the operator confirms.

1. **Inventory** every worktree of the repo (the adapter's list command): branch, merged or not, open PR or not, dirty or clean, unpushed commits, last commit date, size on disk, and its biggest regenerable directories. Add processes still listening on dev ports and containers started from these worktrees. Done when every worktree and process has a row.
2. **Classify** each row:
   - **remove**: branch merged or gone from the remote, tree clean, nothing unpushed;
   - **trim**: worktree still in use; only its regenerable build directories go;
   - **ask**: dirty, unpushed commits, or no clear owner;
   - **keep**: the operator's current workspace, an open PR, a worker still running.
3. **Propose** the table with sizes and the total to free. Wait for the operator.
4. **Apply** approved rows with the adapter's removal command, which refuses dirty trees; trim with the project's own clean command when it has one (`cargo clean`, `bun run clean`), otherwise delete only the directories listed. Never force a dirty removal without a separate yes for that row.
5. **Prove it**: free disk space before and after, and the remaining worktree list.

When one kind of build output dominates every sweep (each worktree carrying its own multi-gigabyte `target/`), that is a lesson for `playbooks/reflect.md`: propose a project-level fix such as a shared build cache, instead of sweeping it forever.
