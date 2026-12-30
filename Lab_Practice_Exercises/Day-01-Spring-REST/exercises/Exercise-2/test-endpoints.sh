#!/usr/bin/env bash
# Day 01 - curl Endpoint Verification Script
# Prerequisite: Exercise-1 Spring Boot app running at http://localhost:8080

set -euo pipefail
BASE_URL="http://localhost:8080/students"

echo "=== 1. GET /students (Expected: 200 OK) ==="
curl -sS -i "${BASE_URL}"
echo ""

echo "=== 2. GET /students/1 (Expected: 200 OK) ==="
curl -sS -i "${BASE_URL}/1"
echo ""

echo "=== 3. GET /students/999 (Expected: 404 Not Found) ==="
curl -sS -i "${BASE_URL}/999"
echo ""

echo "=== 4. POST /students (Expected: 201 Created) ==="
CREATED_RESPONSE=$(curl -sS -w "\n%{http_code}" -X POST "${BASE_URL}" \
  -H "Content-Type: application/json" \
  -d '{
    "studentName": "Meera Krishnan",
    "department": "Cyber Security",
    "email": "meera.krishnan@college.edu",
    "marks": 89.5
  }')
echo "${CREATED_RESPONSE}"
CREATED_ID=$(echo "${CREATED_RESPONSE}" | grep -oE '"studentId"\s*:\s*[0-9]+' | grep -oE '[0-9]+' | head -n 1)
echo "Created Student ID: ${CREATED_ID}"
echo ""

echo "=== 5. PUT /students/${CREATED_ID} (Expected: 200 OK) ==="
curl -sS -i -X PUT "${BASE_URL}/${CREATED_ID}" \
  -H "Content-Type: application/json" \
  -d '{
    "studentName": "Meera Krishnan",
    "department": "AI & Cyber Security",
    "email": "meera.krishnan@college.edu",
    "marks": 93.0
  }'
echo ""

echo "=== 6. DELETE /students/${CREATED_ID} (Expected: 204 No Content) ==="
curl -sS -i -X DELETE "${BASE_URL}/${CREATED_ID}"
echo ""

echo "=== 7. DELETE /students/999 (Expected: 404 Not Found) ==="
curl -sS -i -X DELETE "${BASE_URL}/999"
echo ""

echo "All endpoint checks completed."
