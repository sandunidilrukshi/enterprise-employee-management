#!/bin/bash
set -Eeuo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ "$(git branch --show-current)" != "main" ]]; then
    echo "Expected main branch."
    exit 1
fi

git add README.md
git add .gitignore
git add scripts/
git add backend/package.json backend/package-lock.json
git add backend/server.js backend/test/
git add .github/workflows/
git add database/schema.sql

echo "===== STAGED CHANGES ====="
git status --short

if git diff --cached --quiet; then
    echo "No new changes to commit."
    exit 0
fi

read -r -p "Enter commit message: " MESSAGE

if [[ -z "$MESSAGE" ]]; then
    echo "Commit message cannot be empty."
    exit 1
fi

git commit -m "$MESSAGE"
git push origin main

echo "Git update completed."
