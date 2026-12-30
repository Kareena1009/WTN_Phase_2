#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:8081}"
ITERATIONS="${2:-10}"

for i in $(seq 1 "${ITERATIONS}"); do
  echo "=== [$(date +%H:%M:%S)] Snapshot #${i} ==="
  curl -s "${BASE_URL}/actuator/circuitbreakers"
  echo ""
  curl -s "${BASE_URL}/actuator/health"
  echo ""
  sleep 2
done

echo "=== Recent Circuit Breaker Events ==="
curl -s "${BASE_URL}/actuator/circuitbreakerevents"
echo ""
