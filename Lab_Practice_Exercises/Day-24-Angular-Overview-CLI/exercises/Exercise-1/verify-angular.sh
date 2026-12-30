#!/usr/bin/env bash
set -euo pipefail

echo "=== Angular CLI Environment Verification (Bash) ==="

for tool in node npm; do
  if command -v "$tool" >/dev/null 2>&1; then
    echo "[OK] $tool -> $($tool -v)"
  else
    echo "[MISSING] $tool is not installed."
  fi
done

if command -v ng >/dev/null 2>&1; then
  echo "[OK] Angular CLI found at $(command -v ng)"
  ng version
else
  echo "[MISSING] Angular CLI (ng) is not installed globally."
  echo "Install with: npm install -g @angular/cli@18.2.0"
fi
