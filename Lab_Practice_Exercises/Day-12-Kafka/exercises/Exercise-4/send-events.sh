#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:8081}"

send_event() {
  local payload="$1"
  echo "Sending: ${payload}"
  curl -s -X POST "${BASE_URL}/api/events/students" \
    -H "Content-Type: application/json" \
    -d "${payload}"
  echo ""
}

send_event '{"studentId":1,"name":"Aarav Sharma","department":"Computer Science","email":"aarav.sharma@college.edu"}'
send_event '{"studentId":2,"name":"Priya Nair","department":"Electronics","email":"priya.nair@college.edu"}'
send_event '{"studentId":3,"name":"Rohan Verma","department":"Information Technology","email":"rohan.verma@college.edu"}'
send_event '{"studentId":4,"name":"Ananya Iyer","department":"Data Science","email":"ananya.iyer@college.edu"}'
send_event '{"studentId":5,"name":"Karthik Reddy","department":"Mechanical","email":"karthik.reddy@college.edu"}'
