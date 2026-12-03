#!/bin/bash
set -Eeuo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

echo "===== APPLICATION LOG MONITOR ====="

FILES=(
    "$ROOT/logs/app.log"
    "$ROOT/logs/health-check.log"
    /var/log/nginx/error.log
    /var/log/postgresql/postgresql-18-main.log
)

for FILE in "${FILES[@]}"; do
    echo
    echo "Checking: $FILE"

    if [[ -f "$FILE" ]]; then
        COUNT="$(grep -Eic 'error|fatal|critical' "$FILE" || true)"
        echo "Error-related lines: $COUNT"
        echo "Last modified: $(stat -c '%y' "$FILE")"
    else
        echo "Log file not available."
    fi
done

echo
echo "Log monitoring completed."
