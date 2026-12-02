# TDD

Every behavior change goes **red → green → refactor**. The test is written from the requirement, before the code that satisfies it, so it proves the requirement and not the implementation the agent happened to write.

## The cycle

1. **Red.** Write the smallest test that states one acceptance criterion as observable behavior. Run it. It must fail, and fail *for the intended reason* (the assertion on the missing behavior, not an import error or a typo). Copy the failing output; it is evidence.
2. **Green.** Write the least production code that makes it pass. Run it plus the nearby suite.
3. **Refactor.** With the suite green, clean the code you just wrote. Re-run.
4. Next criterion → back to 1.

A test that passes on first run proves nothing: fix the test or the premise before writing code.

## Choosing the test layer

Use the narrowest layer that observes the behavior, from the project's own test strategy (`TESTING.md`, `docs/testing.md` or equivalent):

| Behavior | Layer |
|---|---|
| pure logic, mapping, validation | unit |
| crosses a real boundary (DB, HTTP, queue) | integration against the real dependency where the project supports it |
| a user flow | component or end-to-end |
| a bug | the layer where the defect is observable, as a regression test |

Mock only at boundaries the project already mocks. A test that mostly verifies mocks is a bad test.

## Commit order is the proof

Commit the red test before the fix (`test: …` then `feat:`/`fix: …`), so the history shows the test failed first. If a pre-commit hook rejects a red commit, commit test and fix together and paste the red output into the PR's verification section.

## Exemptions

Declared in the plan (or the brief, for Simple mode) with one line of reason. Valid exemptions:

- configuration, dependency bumps, docs, copy changes;
- pure visual styling, verified by screenshot instead;
- throwaway prototype that will not ship;
- a defect whose only reproduction needs production-only state: use the closest executable check (script, recorded request, log assertion) and say so.

"The test would be hard to write" is a design signal, not an exemption: report it.

## Tests are the contract

Weaken an existing assertion only when the requirement itself changed, and say which requirement. Changing a test to match a wrong implementation is a defect.
