# Exercise 2 — Create a Kafka Topic Named `student-events`

## Objective
Create the `student-events` topic with **3 partitions** and **1 replica** both via Kafka CLI scripts and programmatically using Spring Kafka's `TopicBuilder`.

## Why 3 Partitions?
- Allows up to 3 parallel consumers in the same consumer group (`marks-group`) to process student events concurrently.
- Messages keyed by `studentId` are routed deterministically to the same partition, preserving ordering per student.

## Included Files
- `create-topic.ps1` / `create-topic.sh` — idempotent CLI scripts (`--if-not-exists`)
- `topic-config/` — Spring Boot app registering a `NewTopic` bean via `KafkaAdmin`
- `expected-outputs.md` — CLI commands and expected outputs

## How to Run
```powershell
# CLI approach (with Docker broker running)
cd Day-12-Kafka\exercises\Exercise-2
.\create-topic.ps1

# Spring Boot approach
cd topic-config
mvn spring-boot:run
```
