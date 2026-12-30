#!/bin/sh
set -eu
export CMS_PORT=18055 COMPOSE_PROJECT_NAME="cdr-check-$$"
compose() {
  sh infrastructure/scripts/compose.sh -p "$COMPOSE_PROJECT_NAME" -f docker-compose.yml -f tests/clean.yml "$@"
}
trap 'compose down' EXIT
compose up -d --wait db cms
pnpm cms:setup
pnpm cms:test
pnpm e2e
