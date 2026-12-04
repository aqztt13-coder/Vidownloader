#!/usr/bin/env bash
set -euo pipefail

# Vidownloader Termux Startup Script
# Builds the React frontend if dist/index.html is missing and launches server.py on 0.0.0.0:8000.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

export PORT="${PORT:-8000}"

if [ ! -f "dist/index.html" ]; then
  echo "Building Vidownloader frontend (dist/)..."
  if [ ! -d "node_modules" ]; then
    npm install
  fi
  VITE_API_BASE_URL="${VITE_API_BASE_URL:-.}" npm run build
fi

PYTHON_BIN="python"
if ! command -v "$PYTHON_BIN" >/dev/null 2>&1; then
  PYTHON_BIN="python3"
fi

echo "Starting Vidownloader server on http://0.0.0.0:${PORT} ..."
exec "$PYTHON_BIN" server.py
