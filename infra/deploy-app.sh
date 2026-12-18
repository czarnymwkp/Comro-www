#!/usr/bin/env bash
# Sprawdza, czy w repozytorium panelu jest nowa wersja. Jeśli tak, buduje ją i podmienia działającą.
# Uruchamiane z crona co 5 minut. Ręcznie: /opt/comro/deploy-app.sh --force
set -euo pipefail
cd /opt/comro
exec 9>/tmp/comro-deploy.lock
flock -n 9 || exit 0
export GIT_SSH_COMMAND="ssh -i /opt/comro/.ssh/deploy_comro_app -o IdentitiesOnly=yes -o UserKnownHostsFile=/opt/comro/.ssh/known_hosts -o StrictHostKeyChecking=yes"
git -C app-src fetch -q origin main
old="$(git -C app-src rev-parse HEAD)"
new="$(git -C app-src rev-parse origin/main)"
if [ "$old" = "$new" ] && [ "${1:-}" != "--force" ]; then exit 0; fi
git -C app-src reset -q --hard origin/main
echo "$(date '+%F %T') wdrażam ${new:0:7}"
docker compose build -q app
docker compose up -d app
docker image prune -f >/dev/null
echo "$(date '+%F %T') gotowe ${new:0:7}"
