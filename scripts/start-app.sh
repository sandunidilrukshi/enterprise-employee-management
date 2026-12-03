#!/bin/bash
set -Eeuo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

mkdir -p logs

PID_FILE="$ROOT/logs/app.pid"
LOG_FILE="$ROOT/logs/app.log"

if [[ -f "$PID_FILE" ]] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
    echo "Application is already running."
    exit 0
fi

rm -f "$PID_FILE"

echo "Checking database connection..."

cd "$ROOT/backend"

node -e '
require("dotenv").config();
const pool = require("./db");
pool.query("SELECT 1")
  .then(() => {
    console.log("Database connection successful");
    return pool.end();
  })
  .catch(async error => {
    console.error("Database connection failed:", error.code || error.message);
    await pool.end();
    process.exit(1);
  });
'

cd "$ROOT/backend"

nohup node server.js >> "$LOG_FILE" 2>&1 &
echo $! > "$PID_FILE"

for i in {1..15}; do
    if curl -fsS http://localhost:3000/api/health >/dev/null; then
        echo "Application started successfully."
        echo "URL: http://localhost:3000"
        exit 0
    fi
    sleep 2
done

echo "Application failed to become healthy."
kill "$(cat "$PID_FILE")" 2>/dev/null || true
rm -f "$PID_FILE"
exit 1
