#!/usr/bin/env bash
# Checks that what was just published is really online: the app's version, and every preview.
# Usage: check-live.sh <site url> <built site folder> <file with "number sha" lines>
set -uo pipefail
URL=${1%/}/
OUT=$2
PRS=${3:-/dev/null}

want=$(grep -o 'const VERSION = "[^"]*"' "$OUT/sw.js")
checks=("sw.js|$want")
while read -r num sha; do
  [ -n "${num:-}" ] && checks+=("pr/$num/index.html|data-sha=\"${sha::8}\"")
done < "$PRS"

for c in "${checks[@]}"; do
  path=${c%%|*}; text=${c#*|}
  ok=""
  # GitHub Pages can take several minutes before a new publish is served everywhere.
  for try in $(seq 1 40); do
    # The query skips GitHub's 10-minute cache.
    if curl -fsSL "$URL$path?check=$GITHUB_RUN_ID-$try" | grep -qF "$text"; then ok=1; break; fi
    sleep 15
  done
  if [ -z "$ok" ]; then echo "::error::Not live after 10 minutes: $URL$path (expected $text)"; exit 1; fi
  echo "Live: $URL$path"
done
