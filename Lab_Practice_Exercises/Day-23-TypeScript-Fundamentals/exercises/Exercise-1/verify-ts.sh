#!/usr/bin/env bash
set -euo pipefail

echo "=== TypeScript Environment Verification (Bash) ==="

for tool in node npm tsc; do
  if command -v "$tool" >/dev/null 2>&1; then
    echo "[OK] $tool -> $($tool -v)"
  else
    echo "[MISSING] $tool is not installed or not in PATH."
  fi
done

if [[ -f "./hello.ts" ]]; then
  echo ""
  echo "Compiling hello.ts..."
  npx tsc
  echo "Running dist/hello.js:"
  node ./dist/hello.js
fi
