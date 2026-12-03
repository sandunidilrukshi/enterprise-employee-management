#!/bin/bash
set -Eeuo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

set -a
source "$ROOT/backend/.env"
set +a

: "${DB_NAME:?Missing DB_NAME}"
: "${DB_USER:?Missing DB_USER}"
: "${DB_PASSWORD:?Missing DB_PASSWORD}"

export PGHOST="${DB_HOST:-localhost}"
export PGPORT="${DB_PORT:-5432}"
export PGUSER="$DB_USER"
export PGPASSWORD="$DB_PASSWORD"

BACKUP_DIR="$ROOT/backups"
mkdir -p "$BACKUP_DIR"

TIMESTAMP="$(date +%Y%m%d_%H%M%S)"
BACKUP_FILE="$BACKUP_DIR/${DB_NAME}_${TIMESTAMP}.dump"

if pg_dump -Fc -f "$BACKUP_FILE" "$DB_NAME"; then
    echo "Database backup successful."
    ls -lh "$BACKUP_FILE"
else
    rm -f "$BACKUP_FILE"
    echo "Database backup failed."
    exit 1
fi

unset PGPASSWORD
