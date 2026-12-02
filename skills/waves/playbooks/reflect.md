# Reflect

**Turn a lesson into structure so the next run cannot repeat the mistake.** Runs when the operator asks, or when a task's retro names a lesson.

1. **Collect** from the session: each operator correction, each failed check, each escalation, each review finding of high or critical severity. Done when every item has the moment it happened and its cost (rework, tokens, a wrong result shipped).
2. **Filter.** Keep a lesson only if it would change a future decision. A one-off is an anecdote; the second occurrence is a rule. Lessons already enforced somewhere are dropped.
3. **Place** each kept lesson at the highest rung that works:
   1. architecture or data structure that makes the mistake impossible;
   2. type, lint rule or CI check whose error names the fix;
   3. test;
   4. project doc, ADR or `AGENTS.md`;
   5. this skill pack (a playbook step, a principle, a template field): only for lessons about the workflow itself.
   Say why each higher rung does not fit.
4. **Propose**, as a table: lesson · evidence · rung · exact change. Wait for the operator's approval; then apply each approved change as its own commit, proving a new check fails on the original mistake.
