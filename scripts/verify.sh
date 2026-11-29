#!/usr/bin/env bash
set -euo pipefail

frontend=$(cd -- "$(dirname -- "$0")/.." && pwd -P)
docker buildx build --target build --output type=cacheonly "$frontend"
printf '%s\n' 'Frontend OK: tipos y artefacto estático compilados con pnpm.'
