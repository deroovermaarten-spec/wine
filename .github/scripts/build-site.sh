#!/usr/bin/env bash
# Builds the site that goes to GitHub Pages:
#  - the app itself, from the commit that is checked out (the main branch);
#  - a preview of every open pull request under pr/<number>/, so a change can be tried on a phone before the merge.
# Usage: build-site.sh <output folder> <file with one "number sha" line per open pull request>
set -euo pipefail
OUT=$1
PRS=${2:-/dev/null}
SKIP=(--exclude .git --exclude .github --exclude .claude --exclude README.md --exclude CLAUDE.md --exclude firestore.rules --exclude worker)

rm -rf "$OUT"
mkdir -p "$OUT"
rsync -a "${SKIP[@]}" ./ "$OUT/"

# Every publish of a new commit gets its own cache name, so phones pick up the new files.
# Only the commit counts: publishing the same app again (e.g. for a new preview) does not ask phones to update.
# Only the VERSION line: elsewhere in sw.js "__BUILD__" must stay, that is how it tells a local copy (DEV) apart.
ver=$(git rev-parse --short=8 HEAD)
sed -i "s/^const VERSION = \"mw-__BUILD__\";/const VERSION = \"mw-$ver\";/" "$OUT/sw.js"
grep -q "^const VERSION = \"mw-$ver\";" "$OUT/sw.js" || { echo "version stamp failed"; exit 1; }

while read -r num sha; do
  [ -n "${num:-}" ] || continue
  short=${sha::8}
  echo "Preview of pull request #$num ($short)"
  git cat-file -e "$sha^{commit}" 2>/dev/null || git fetch --quiet --no-tags --depth=1 origin "$sha"
  src=$(mktemp -d)
  git archive "$sha" | tar -x -C "$src"
  dest="$OUT/pr/$num"
  mkdir -p "$dest"
  rsync -a "${SKIP[@]}" --exclude pr "$src/" "$dest/"
  rm -rf "$src"

  # A preview keeps nothing offline: it always shows the newest files of the pull request,
  # and it never touches the caches of the real app (same website, so they share storage).
  cat > "$dest/sw.js" <<'SW'
// Preview of a pull request: no offline copy, the files always come straight from the website.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
SW

  # A label on screen, so a preview is never mistaken for the real app.
  label="<div id=\"mw-preview\" data-sha=\"$short\" style=\"position:fixed;top:calc(env(safe-area-inset-top,0px) + 4px);left:50%;transform:translateX(-50%);z-index:2147483647;pointer-events:none;background:#b3261e;color:#fff;font:600 11px/1.7 system-ui,sans-serif;padding:0 10px;border-radius:99px;opacity:.92;box-shadow:0 1px 4px rgba(0,0,0,.3)\">Voorbeeld #$num</div>"
  sed -i "s|</body>|$label</body>|; 0,/<title>/s|<title>|<title>Voorbeeld #$num · |" "$dest/index.html"
  grep -q "data-sha=\"$short\"" "$dest/index.html" || { echo "preview label failed for #$num"; exit 1; }
done < "$PRS"
