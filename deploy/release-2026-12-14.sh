#!/usr/bin/env bash
# Release of 2026-12-14: the website image is built by GitHub Actions instead of on the server.
# Run from a checkout of the pull request's branch on the owner's computer:  bash deploy/release-2026-12-14.sh
#
# 1. Installs the new deploy script on the server (the old one is kept beside it). It still accepts the old
#    request, so nothing changes until step 2.
# 2. Merges the pull request into main, which starts the first deploy that builds on GitHub.
# 3. Waits for the deploy and checks the live sites.
set -euo pipefail
HOST=root@2.25.127.101
PR=${1:?Give the pull request number, for example: bash deploy/release-2026-12-14.sh 16}
here=$(cd "$(dirname "$0")" && pwd)

echo "1/3 Install the deploy script on the server"
bash -n "$here/deploy.sh"
scp -q "$here/deploy.sh" "$HOST:/opt/paertner/deploy.sh.new"
ssh "$HOST" 'set -e
cd /opt/paertner
bash -n deploy.sh.new
cp -p deploy.sh "deploy.sh.before-2026-12-14"
install -m 700 -o root -g root deploy.sh.new deploy.sh
rm deploy.sh.new
echo "  installed; previous script kept as /opt/paertner/deploy.sh.before-2026-12-14"'

echo "2/3 Merge and deploy"
gh pr merge "$PR" --repo TanhuKowski/paertner --squash
sleep 15
run=$(gh run list --repo TanhuKowski/paertner --workflow "Deploy VPS" --branch main --event push --limit 1 --json databaseId --jq '.[0].databaseId')
gh run watch "$run" --repo TanhuKowski/paertner --exit-status

echo "3/3 Live checks"
for u in https://paertner.com/ https://paertner.com/blog https://paertner.com/quote https://app.paertner.com/ https://handymaen.com/ https://addrify.online/; do
  printf "  %-34s %s\n" "$u" "$(curl -s -o /dev/null -m 20 -w '%{http_code} in %{time_total}s' "$u")"
done
echo "  paertner.com pages should be 200; the apps answer 200 or 307."
ssh "$HOST" 'echo "  deployed: $(cat /opt/paertner/deployed-sha)"; uptime'
