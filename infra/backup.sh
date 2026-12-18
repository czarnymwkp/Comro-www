#!/usr/bin/env bash
# Nocna kopia wszystkich baz. Trzyma 14 ostatnich dni w /opt/comro/backups.
set -euo pipefail
cd /opt/comro
mkdir -p backups
chmod 700 backups
docker compose exec -T postgres pg_dumpall -U postgres | gzip > "backups/bazy-$(date +%F).sql.gz"
find backups -name 'bazy-*.sql.gz' -mtime +14 -delete
