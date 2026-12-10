#!/usr/bin/env bash
# Puts the preview link on every open pull request (one comment per pull request, updated on each new commit).
# Usage: comment-previews.sh <site url> <file with "number sha" lines>
set -euo pipefail
URL=${1%/}/
PRS=${2:-/dev/null}
MARK="<!-- mw-preview -->"

while read -r num sha; do
  [ -n "${num:-}" ] || continue
  short=${sha::8}
  link="${URL}pr/$num/"
  body="$MARK
📱 **Probeer deze wijziging op je telefoon:** $link

Versie \`$short\`. De link toont altijd de nieuwste stand van deze pull request en verdwijnt na de merge.
Let op: het voorbeeld gebruikt je echte kelder en account. Wat je hier bewaart, staat ook in de echte app."
  old=$(gh api "repos/$REPO/issues/$num/comments?per_page=100" \
    --jq "[.[] | select(.user.login == \"github-actions[bot]\" and (.body | startswith(\"$MARK\")))][0] | .id // empty, .body // empty" | head -c 100000)
  id=$(printf '%s\n' "$old" | head -n1)
  if [ -z "$id" ]; then
    gh api "repos/$REPO/issues/$num/comments" -f body="$body" --silent
    echo "#$num: preview link posted"
  elif ! grep -qF "\`$short\`" <<<"$old"; then
    gh api -X PATCH "repos/$REPO/issues/comments/$id" -f body="$body" --silent
    echo "#$num: preview link updated"
  else
    echo "#$num: preview link already up to date"
  fi
done < "$PRS"
