# Exercise 4 — Send a Student Registration Event

## Objective
Publish realistic student registration events to the Kafka topic `student-events` using Postman, PowerShell, or Bash/curl, and verify delivery with the Kafka console consumer.

## Included Files
- `Student-Events-Kafka.postman_collection.json` — import directly into Postman
- `send-events.ps1` / `send-events.sh` — automated batch scripts for all 5 students
- `sample-payloads.json` — canonical event payloads
- `console-consumer-commands.md` — console verification commands & sample output

## How to Run
1. Ensure Kafka (`Exercise-1`), topic `student-events` (`Exercise-2`), and Producer (`Exercise-3`) are running.
2. In terminal 1, run the console consumer from `console-consumer-commands.md`.
3. In terminal 2, send all 5 events:
   ```powershell
   cd Day-12-Kafka\exercises\Exercise-4
   .\send-events.ps1
   ```
