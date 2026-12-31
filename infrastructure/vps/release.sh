#!/bin/bash
set -euo pipefail
# Se ejecuta dentro del directorio de la nueva versión.
root=$(cd ../.. && pwd -P)
test "$root" = /home/repositories/centro-eventos
test -s "$root/.env"
test ! -e "$root/current" || test -L "$root/current"
dc() {
  docker compose -p cdr-centro-eventos --env-file "$root/.env" -f docker-compose.yml -f compose.vps.yml --profile web --profile tools "$@"
}
dc config -q
dc build setup web
if [ -L "$root/current" ]; then
  # Respaldar la versión anterior antes de iniciar cambios.
  (cd -P "$root/current" && bash infrastructure/vps/backup.sh)
fi
dc up -d --wait --wait-timeout 360 db cms
dc run --rm --no-deps -T setup
for sql in history availability; do
  dc exec -T db psql -v ON_ERROR_STOP=1 -U directus < "infrastructure/scripts/$sql.sql"
done
dc up -d --wait --wait-timeout 180 web
dc exec -T web node -e 'Promise.all(["/","/home","/salones","/disponibilidad"].map(async path=>{const r=await fetch("http://127.0.0.1:4321"+path);if(!r.ok)process.exitCode=1}))'
link="$PWD.next"
ln -s "releases/${PWD##*/}" "$link"
mv -Tf "$link" "$root/current"
echo "Versión verificada y activada: ${PWD##*/}"
