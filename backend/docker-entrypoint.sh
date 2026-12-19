#!/bin/sh
set -e

if [ "${RUN_MIGRATIONS:-false}" = "true" ]; then
  echo "[entrypoint] Applying database migrations..."
  ./node_modules/.bin/prisma migrate deploy
fi

# Idempotent: syncs roles/permissions, creates the first super admin only if missing,
# and adds sample data only when the catalogue is still empty. Safe to leave on.
if [ "${RUN_SEED:-false}" = "true" ]; then
  echo "[entrypoint] Seeding roles, first admin and (optionally) sample data..."
  node dist/seed/seed.js
fi

exec "$@"
