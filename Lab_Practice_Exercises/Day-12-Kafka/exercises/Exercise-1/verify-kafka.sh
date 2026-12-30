#!/usr/bin/env bash
set -euo pipefail

BOOTSTRAP_SERVER="${1:-localhost:9092}"
CONTAINER_NAME="${2:-wtn-kafka-broker}"

echo "Checking Docker container..."
docker ps --filter "name=${CONTAINER_NAME}" --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo "Checking Kafka broker API versions..."
docker exec "${CONTAINER_NAME}" /opt/kafka/bin/kafka-broker-api-versions.sh --bootstrap-server "${BOOTSTRAP_SERVER}" | head -n 5

echo "Listing existing topics..."
docker exec "${CONTAINER_NAME}" /opt/kafka/bin/kafka-topics.sh --list --bootstrap-server "${BOOTSTRAP_SERVER}"
