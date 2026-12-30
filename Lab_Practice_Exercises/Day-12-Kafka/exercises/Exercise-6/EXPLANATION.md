# Exercise 6 — Receive and Display the Student Registration Event

## Objective
Enhance the Kafka Consumer (`kafka-consumer-display/`, port `8083`) to display a formatted event banner in console logs and store received events in a thread-safe in-memory log accessible via REST (`GET /api/events/received`).

## Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/events/received` | List all received student events with partition & offset |
| `GET` | `/api/events/received/count` | Return total count of received events |
| `DELETE` | `/api/events/received` | Clear the in-memory log |

## How to Run
```powershell
cd Day-12-Kafka\exercises\Exercise-6\kafka-consumer-display
mvn spring-boot:run
```
Then send events using `Exercise-4\send-events.ps1` and inspect:
```powershell
Invoke-RestMethod http://localhost:8083/api/events/received | ConvertTo-Json -Depth 5
```
