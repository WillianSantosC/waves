# Evidence

A claim of done is a list of checks, each with the command or action, its real output (trimmed to the lines that matter), and a verdict. The operator should be able to rerun any of it.

## Verdicts

- **PASS**: ran on the matching surface and showed the expected result.
- **FAIL**: ran and showed something else. Include the output.
- **INCONCLUSIVE**: ran, but on the wrong surface, against a proxy, replayed from a build or test cache, or flaky. Say why.
- **NOT RUN**: say why. Never omitted.

## Matching surface

The check has to exercise the thing the change affects:

| Change | Matching surface |
|---|---|
| library or pure logic | its tests, red output first |
| HTTP endpoint | a real request against the running service, plus tests |
| UI | the changed flow in the running app, screenshot of the result |
| CLI | the real command on a real input |
| data or migration | the written value read back |
| performance | before and after on the same machine, several runs, with the range |
| refactor | the behavior pin green before and after |

Lint, typecheck and a passing build are required gates, not proof of behavior.

## Deterministic first

Run the project's own gates before any judgment: lint, typecheck, the affected tests (the commands in `AGENTS.md`). Only then read the diff for what tools cannot see: scope, design, missed criteria.

## Format

```
Evidence
- [PASS] bun run test --filter=@app/web -- watchlist   → 14 passed
- [PASS] red first: "expected 3 items, received 0" (commit abc123)
- [PASS] bun run typecheck --affected                  → 0 errors
- [INCONCLUSIVE] e2e: dev server port busy, ran unit only
- [NOT RUN] visual check: no browser in this environment
```
