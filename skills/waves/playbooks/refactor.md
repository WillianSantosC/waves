# Refactor

**The structure changes; the behavior does not.** Found a missing feature or a real bug along the way? It becomes its own task.

1. **Pin the behavior.** Trace the contract callers rely on, then make sure tests cover it. Missing coverage → write characterization tests first and see them green on the current code. Typecheck and lint are not a pin. Done when the pin is green and covers every path the refactor moves.
2. **Name the target shape**: module layout, types and call graph as if built today. It must delete branches, layers or invalid states; indirection added is a regression.
3. **Subtract first.** Dead code, one-caller wrappers, redundant checks, as their own commit.
4. **Move in small steps**, the pin green after each. Changing an API: migrate every caller and delete the old one in the same change, no compatibility shim. Grep renames in strings and docs too. Mechanical edits go to a cheap worker with exact scope.
5. **Prove equivalence** on the real artifact: the pin, plus an old-vs-new comparison for larger moves.
6. **Keep it only if** reader load dropped (fewer layers, branches or hidden state). Otherwise revert.
7. Run `playbooks/opening-pr.md`. Commits: subtraction, then reshape, then cleanup.

**Reply:** structure before and after, the pin, the equivalence proof, what got reverted, retro lines.
