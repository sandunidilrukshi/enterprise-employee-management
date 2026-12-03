#!/bin/bash
set -Eeuo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPORT="$ROOT/logs/health-check.log"

mkdir -p "$ROOT/logs"

echo "===== HEALTH CHECK $(date) =====" | tee -a "$REPORT"

if curl -fsS --max-time 5 http://localhost:3000/api/health; then
    echo -e "\nAPI STATUS: HEALTHY" | tee -a "$REPORT"
else
    echo -e "\nAPI STATUS: FAILED" | tee -a "$REPORT"
    exit 1
fi

if sudo -u postgres pg_isready -q; then
    echo "POSTGRESQL STATUS: READY" | tee -a "$REPORT"
else
    echo "POSTGRESQL STATUS: FAILED" | tee -a "$REPORT"
    exit 1
fi

if systemctl is-active --quiet nginx; then
    echo "NGINX STATUS: ACTIVE" | tee -a "$REPORT"
else
    echo "NGINX STATUS: NOT ACTIVE" | tee -a "$REPORT"
fi

echo "Health check completed."
