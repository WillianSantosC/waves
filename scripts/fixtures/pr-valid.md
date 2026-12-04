## Summary

Releases waves 0.2.0, so installs can pin the version that carries the start-gate, gate-list, portability and validation changes merged in #2.

- [x] Rename `Unreleased` to `0.2.0 · 2026-12-04` in `CHANGELOG.md`
- [x] Point the README's pinned-install example to `v0.2.0`

## Type of Change

- [ ] ✨ Feature
- [ ] 🐛 Fix
- [ ] ♻️ Refactor
- [x] 📦 Chore
- [ ] 📚 Documentation
- [ ] 💥 Breaking Change

## Related Issues

Relates to #2

## Success Criteria

- `CHANGELOG.md` lists 0.2.0 with its date and no `Unreleased` section left behind
- After merge and tagging, `git clone --branch v0.2.0 https://github.com/WillianSantosC/waves` checks out this release
- `scripts/check.sh` stays green on `main`

## How to Validate

1. Run `scripts/check.sh` and verify it prints `PASS: limits and pointers`
2. Run `grep -n '^## ' CHANGELOG.md` and verify the headings are `## 0.2.0 · 2026-12-04` then `## 0.1.0 · 2026-12-03`
3. Run `grep -n 'clone --branch' README.md` and verify it shows `v0.2.0`

## Reviewer Notes

- The `v0.2.0` tag is created and pushed on the merge commit after this PR merges; until then the README example points to a tag that does not exist yet.
- Minor bump per the changelog's semver rule: #2 changed rules (start gate scope, gate list) without removing or reversing any.

## Additional Context

🤖 Generated with [Claude Code](https://claude.com/claude-code)

