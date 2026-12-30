#!/usr/bin/env bash
set -euo pipefail

CALL_COUNT="${1:-8}"
STUDENT_URL="${STUDENT_URL:-http://localhost:8081}"
COURSE_URL="${COURSE_URL:-http://localhost:8082}"

echo "Enabling failure simulation on Course Service..."
curl -s -X POST "${COURSE_URL}/api/courses/simulate-failure?enabled=true"
echo ""

echo "Sending ${CALL_COUNT} sequential calls to ${STUDENT_URL}/api/students/1/with-course ..."
for i in $(seq 1 "${CALL_COUNT}"); do
  echo "--- Call ${i} ---"
  curl -s "${STUDENT_URL}/api/students/1/with-course"
  echo ""
  echo "Circuit Breaker state:"
  curl -s "${STUDENT_URL}/actuator/circuitbreakers"
  echo ""
  sleep 0.4
done
