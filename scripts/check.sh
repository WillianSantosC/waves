#!/usr/bin/env bash
# Structural checks for the skill pack: size limits from AGENTS.md and pointers that resolve.
set -euo pipefail
cd "$(dirname "$0")/../skills/waves"
fail=0

limit() { # file max
  local n; n=$(wc -l < "$1")
  if (( n > $2 )); then echo "FAIL $1: $n lines (max $2)"; fail=1; fi
}
limit SKILL.md 150
for f in playbooks/*.md; do limit "$f" 40; done

# Every pointer to a pack file must exist.
while IFS=: read -r file ref; do
  [[ -f "$ref" ]] || { echo "FAIL $file: points to missing $ref"; fail=1; }
done < <(grep -oE '(playbooks|references|templates|adapters)/[a-z0-9-]+\.md|\b(principles|worker)\.md' -r --include='*.md' . \
         | sed 's#^\./##' | sort -u)

# Every "SKILL.md §N" must name an existing section.
for n in $(grep -ohE 'SKILL\.md §[0-9]+' -r --include='*.md' . | grep -oE '[0-9]+$' | sort -u); do
  grep -qE "^## $n\. " SKILL.md || { echo "FAIL: SKILL.md §$n does not exist"; fail=1; }
done

(( fail == 0 )) && echo "PASS: limits and pointers"
exit $fail
