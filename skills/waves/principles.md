# Principles

Shared vocabulary. Each name is a steering handle: the operator can say "prove it works" and the whole rule applies. When a principle changes a decision, name it and the decision in your reply.

## Scope and design

- **Smallest change.** Sizing a diff or tempted by a new layer, option or abstraction. The smallest change that meets the goal ships; deletion beats addition.
- **Subtract before you add.** Sequencing an addition or refactor. Remove dead code and one-caller wrappers first, then build on the simpler base.
- **Name the data shape.** Before writing logic. Choose the types, states and structure first (a typed model, a state machine, a table) so the logic falls out of them instead of scattered conditionals.
- **Redesign from first principles.** A new requirement strains the existing design. Shape it as if it had been there from day one, then migrate callers and delete the old path in the same wave.
- **Boundary discipline.** Validation, parsing, framework or vendor adapters. Check and translate at the boundary; trust internal types; keep business logic pure.

## Verification

- **Prove it works.** Before declaring done. Check the real artifact on the matching surface: run the command, open the page, read the stored value. "It compiles" proves compiling.
- **Test behavior, not implementation.** Writing or keeping a test. Assert what a caller or user observes, so the test breaks when behavior breaks and survives internal changes.
- **Fix root causes.** Debugging. Trace the symptom to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate.
- **Attack the premise.** Two fixes failed the same check. Write down the premise they shared and test it directly before a third attempt.
- **Sequence verifiable units.** Multi-step work. Small units, each ending in a passing check before the next starts; commit order tells that story.

## Delegation

- **Separate before serializing.** Concurrent workers might write the same file, branch or record. Remove the sharing (split the files, own worktrees) before adding coordination.
- **Guard the context window.** Large reads, logs or searches. Send bulk to a cheap worker and keep its summary; the coordinator's context is for decisions.
- **Encode lessons in structure.** The same correction a second time. Make it a lint rule, type, test or script; prose is the last resort.
