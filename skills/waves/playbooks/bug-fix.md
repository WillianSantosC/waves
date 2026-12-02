# Bug fix

**Every shipped line traces to evidence.** A change that "might help" is a hypothesis; it does not ship.

1. **Reproduce** on the matching surface: a failing test, a command, a request, a browser flow. If it does not reproduce, tighten conditions or add instrumentation until it does. Ask the operator only after that, naming exactly what you could not reach. Done when you have a repro that fails on demand.
2. **Root-cause.** List candidate causes; eliminate them with runtime evidence (logs, breakpoints, bisect), cheapest split first. Send bulk reading to a cheap explorer. Done when one mechanism survives and you can show it, not argue it.
3. **Red.** Encode the repro as a regression test at the layer where the defect is observable (`references/tdd.md`). It fails for the root-cause reason. Commit it.
4. **Fix** at the root, the smallest change the evidence justifies. Simple mode: inline. Fix spans modules or changes a contract: Standard, plan first.
5. **Green.** The regression test passes, the original repro passes on the same surface, the nearby suite stays green. Revert anything a refuted hypothesis motivated.
6. Run `playbooks/opening-pr.md`.

Two fixes failed? Stop: **attack the premise** (`principles.md`).

**Reply:** what was broken, the root cause with its evidence, the fix, the red-then-green output verbatim, retro lines.
