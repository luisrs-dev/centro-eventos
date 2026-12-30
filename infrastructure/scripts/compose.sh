#!/bin/sh
set -eu
if command -v docker >/dev/null 2>&1 && docker compose version >/dev/null 2>&1; then
  exec docker compose "$@"
fi
resources="$HOME/Applications/Docker.app/Contents/Resources"
export PATH="$resources/bin:$resources/cli-plugins:$PATH"
export DOCKER_HOST="${DOCKER_HOST:-unix://$HOME/.docker/run/docker.sock}"
exec docker-compose "$@"
