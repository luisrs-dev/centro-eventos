#!/bin/bash
set -euo pipefail
umask 077
root=$(cd ../.. && pwd -P)
test "$root" = /home/repositories/centro-eventos
dc() {
  docker compose -p cdr-centro-eventos --env-file "$root/.env" -f docker-compose.yml -f compose.vps.yml --profile web "$@"
}
out=$(mktemp -d "$root/backups/$(date -u +%Y%m%d-%H%M%S)-XXXXXXXX")
dc exec -T db pg_dump -U directus -Fc directus > "$out/database.dump"
dc exec -T db pg_restore -l < "$out/database.dump" >/dev/null
dc exec -T cms tar -C /directus/uploads -czf - . > "$out/uploads.tar.gz"
tar -tzf "$out/uploads.tar.gz" >/dev/null
pwd -P > "$out/release"
echo "Respaldo verificado en $out"
