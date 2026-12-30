#!/bin/bash
set -euo pipefail
umask 077
command -v flock >/dev/null
command -v openssl >/dev/null
docker compose version
docker info >/dev/null
df -h /home/repositories
free -h
if ss -H -ltn | grep -E ':(19434|19435) ' >/dev/null; then
  echo "Los puertos de revisión están ocupados."
  exit 1
fi
root=/home/repositories/centro-eventos
mkdir "$root" || { echo "La ruta ya existe o no se puede crear. Revisa el destino."; exit 1; }
cd "$root"
mkdir releases backups
cat > .env <<VARS
DB_PASSWORD=$(openssl rand -hex 32)
DIRECTUS_SECRET=$(openssl rand -hex 32)
DIRECTUS_TOKEN=$(openssl rand -hex 32)
ADMIN_EMAIL=admin@centro-eventos.invalid
ADMIN_PASSWORD=$(openssl rand -hex 32)
EDITOR_EMAIL=editor@centro-eventos.invalid
EDITOR_PASSWORD=$(openssl rand -hex 32)
WEB_PORT=19434
CMS_PORT=19435
CACHE_SECONDS=120
SITE_URL=http://127.0.0.1:19434
CMS_PUBLIC_URL=http://127.0.0.1:19435
VARS
echo "Configuración privada creada en $root/.env. Revisa usuarios y puertos antes del primer despliegue."
