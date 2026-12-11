#!/usr/bin/env bash
# Release of 2026-12-11: services-only redesign, SEO files, chat assistant.
# Run from a checkout of this repository on the owner's computer:  bash deploy/release-2026-12-11.sh
#
# 1. Copies the assistant's three settings (AI_BASE_URL, AI_API_KEY, AI_MODEL) from the dashboard's
#    environment file on the server to the website's, without printing them. Skips any that are already set.
# 2. Merges pull request 1 into main, which starts the production deploy.
# 3. Waits for the deploy and checks the live site.
set -euo pipefail
HOST=root@2.25.127.101
PR=1

echo "1/3 Assistant settings"
ssh "$HOST" 'set -e
src=/opt/paertner-dashboard/shared/app.env
dst=/opt/paertner/shared/app.env
for k in AI_BASE_URL AI_API_KEY AI_MODEL; do
  if grep -q "^$k=" "$dst"; then echo "  $k: already set"; continue; fi
  line=$(grep "^$k=" "$src" | tail -n 1 || true)
  if [ -z "$line" ]; then echo "  $k: not found in the dashboard settings (the chat button stays hidden)"; continue; fi
  printf "%s\n" "$line" >> "$dst"; echo "  $k: copied"
done'

echo "2/3 Merge and deploy"
gh pr merge "$PR" --repo TanhuKowski/paertner --squash
sleep 15
run=$(gh run list --repo TanhuKowski/paertner --workflow "Deploy VPS" --branch main --limit 1 --json databaseId --jq '.[0].databaseId')
gh run watch "$run" --repo TanhuKowski/paertner --exit-status

echo "3/3 Live checks"
check() { printf "  %-34s %s\n" "$1" "$(curl -s -o /dev/null -w '%{http_code}' "https://paertner.com$1")"; }
for p in / /services /services/seo /quote /book /blog /robots.txt /llms.txt /sitemap.xml /work; do check "$p"; done
echo "  /work should be 308 or 301, the rest 200."
if curl -s https://paertner.com/ | grep -qi 'name="robots" content="noindex'; then echo "  Indexing: still OFF (check Site settings)"; else echo "  Indexing: on"; fi
if curl -s https://paertner.com/ | grep -q 'chat-launcher'; then echo "  Chat button: shown"; else echo "  Chat button: not shown (assistant settings missing)"; fi
