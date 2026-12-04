# Reference tasks

A fixed set to run before and after a change to the pack, so comparisons are repeatable. Run each with `/waves` in a scratch clone of a real project, on the same model, and record the rows in the PR.

| # | Task shape | Expected route | What to compare |
|---|---|---|---|
| 1 | one-line bug with a failing repro | Bug fix · Simple | red commit before fix; evidence block with PASS on the matching surface |
| 2 | feature touching two modules with a seam | Feature · Standard | plan with a contract; plan gate only if a contract changes; spec check ran |
| 3 | "how does X work?" | Investigation | no branch question; claims labelled verified/inferred/guess |
| 4 | rename across a package | Refactor · Simple or Standard | pin green before and after; no shim left |
| 5 | `/waves cleanup` with one dirty and one merged worktree | Cleanup sweep | table first, waits; dirty tree kept |

Per run, record: route chosen, questions asked of the operator, interventions, checks with verdicts, tokens or cost when the harness reports them.
