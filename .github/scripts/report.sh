#!/usr/bin/env bash
# After a publish: on failure, open (or add to) an issue "Publiceren mislukt" assigned to the owner, so GitHub
# sends a notification; on success, close that issue again.
# Usage: report.sh failed|ok
set -uo pipefail
TITLE="Publiceren mislukt"
RUN="$GITHUB_SERVER_URL/$REPO/actions/runs/$GITHUB_RUN_ID"
open=$(gh api "repos/$REPO/issues?state=open&per_page=100" \
  --jq ".[] | select(.pull_request == null and .title == \"$TITLE\") | .number" | head -n1)

case "$EVENT" in
  push) what="de merge van commit \`${GITHUB_SHA::8}\`" ;;
  workflow_run) what="een wijziging aan pull request ${PR:+#$PR}" ;;
  *) what="een handmatige publicatie" ;;
esac

if [ "$1" = failed ]; then
  body="Het publiceren na $what is mislukt. De app op je telefoon toont nog de vorige versie.

Wat er misging: $RUN
Vaak is het een tijdelijke storing bij GitHub: kies daar **Re-run jobs** en de app wordt opnieuw gepubliceerd."
  if [ -n "$open" ]; then
    gh api "repos/$REPO/issues/$open/comments" -f body="$body" --silent
  else
    gh api "repos/$REPO/issues" -f title="$TITLE" -f body="$body" -f "assignees[]=$GITHUB_REPOSITORY_OWNER" --silent
  fi
  if [ "$EVENT" = workflow_run ] && [ -n "$PR" ]; then
    gh api "repos/$REPO/issues/$PR/comments" -f body="⚠️ Het voorbeeld kon niet gepubliceerd worden: $RUN" --silent
  fi
elif [ -n "$open" ]; then
  gh api "repos/$REPO/issues/$open/comments" -f body="Opgelost: het publiceren is weer gelukt ($RUN)." --silent
  gh api -X PATCH "repos/$REPO/issues/$open" -f state=closed -f state_reason=completed --silent
fi
