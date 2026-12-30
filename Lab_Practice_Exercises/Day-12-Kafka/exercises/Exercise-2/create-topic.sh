#!/usr/bin/env bash
set -euo pipefail

TOPIC_NAME="${1:-student-events}"
PARTITIONS="${2:-3}"
REPLICAS="${3:-1}"
BOOTSTRAP_SERVER="${4:-localhost:9092}"
CONTAINER_NAME="${5:-wtn-kafka-broker}"

docker exec "${CONTAINER_NAME}" /opt/kafka/bin/kafka-topics.sh \
  --create --if-not-exists \
  --topic "${TOPIC_NAME}" \
  --bootstrap-server "${BOOTSTRAP_SERVER}" \
  --partitions "${PARTITIONS}" \
  --replication-factor "${REPLICAS}"

echo "=== Topic List ==="
docker exec "${CONTAINER_NAME}" /opt/kafka/bin/kafka-topics.sh --list --bootstrap-server "${BOOTSTRAP_SERVER}"

echo "=== Topic Description ==="
docker exec "${CONTAINER_NAME}" /opt/kafka/bin/kafka-topics.sh --describe --topic "${TOPIC_NAME}" --bootstrap-server "${BOOTSTRAP_SERVER}"
