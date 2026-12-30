#!/bin/sh
set -eu
export CMS_PORT=28055 WEB_PORT=24321 COMPOSE_PROJECT_NAME="cdr-vps-test-$$"
dc(){
 sh infrastructure/scripts/compose.sh -p "$COMPOSE_PROJECT_NAME" -f docker-compose.yml -f compose.vps.yml -f tests/clean.yml --profile web --profile tools "$@"
}
trap 'dc down' EXIT
dc build setup web
dc up -d --wait db cms
dc run --rm --no-deps -T setup
for sql in history availability; do
 dc exec -T db psql -v ON_ERROR_STOP=1 -U directus < "infrastructure/scripts/$sql.sql"
done
dc up -d --wait web
dc exec -T web node -e 'Promise.all(["/","/salones","/disponibilidad"].map(async path=>{const r=await fetch("http://127.0.0.1:4321"+path);if(!r.ok)throw Error(path)}))'
echo 'Prueba VPS correcta'
