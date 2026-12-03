
#!/bin/bash
set -Eeuo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

set -a
source "$ROOT/backend/.env"
set +a

: "${DB_NAME:?Missing DB_NAME}"
: "${DB_USER:?Missing DB_USER}"

if [[ ! "$DB_NAME" =~ ^[a-zA-Z0-9_]+$ ]] ||
   [[ ! "$DB_USER" =~ ^[a-zA-Z0-9_]+$ ]]; then
    echo "Invalid database configuration."
    exit 1
fi

RESTORE_DB="${DB_NAME}_restore_test"
TEMP_BACKUP="/tmp/${RESTORE_DB}.dump"

BACKUP_FILE="${1:-}"

if [[ -z "$BACKUP_FILE" ]]; then
    BACKUP_FILE="$(find "$ROOT/backups" -maxdepth 1 \
        -name '*.dump' -type f \
        -printf '%T@ %p\n' | sort -nr | head -1 | cut -d' ' -f2-)"
fi

if [[ -z "$BACKUP_FILE" || ! -f "$BACKUP_FILE" ]]; then
    echo "Backup file not found."
    exit 1
fi

echo "Copying backup with safe permissions..."

sudo install -o postgres -g postgres -m 600 \
    "$BACKUP_FILE" "$TEMP_BACKUP"

cleanup() {
    sudo rm -f "$TEMP_BACKUP"
}
trap cleanup EXIT

echo "Preparing isolated restore database..."

# Only the dedicated restore-test database is replaced.
if sudo -u postgres psql -d postgres -tAc \
    "SELECT 1 FROM pg_database WHERE datname='$RESTORE_DB'" | grep -q 1; then

    sudo -u postgres dropdb "$RESTORE_DB"
fi

sudo -u postgres createdb -O "$DB_USER" "$RESTORE_DB"

echo "Restoring backup..."

sudo -u postgres pg_restore \
    --no-owner \
    --role="$DB_USER" \
    -d "$RESTORE_DB" \
    "$TEMP_BACKUP"

echo "Verifying restored employees table..."

sudo -u postgres psql -d "$RESTORE_DB" \
    -c "SELECT COUNT(*) FROM employees;"

echo "Restore verification successful."
echo "Test database: $RESTORE_DB"
echo "Original database remains unchanged."

