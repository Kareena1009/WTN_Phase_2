# Exercise 3 — Create a Kafka Producer

## Objective
Build a Spring Boot Kafka Producer (`kafka-producer/`, port `8081`) using `KafkaTemplate<String, StudentRegisteredEvent>` and JSON serialization to publish events to the `student-events` topic via `POST /api/events/students`.

## Key Design Points
- `StringSerializer` for message key (`studentId`) ensures deterministic partitioning per student.
- `JsonSerializer` with `spring.json.add.type.headers: false` produces clean, language-agnostic JSON consumable by any microservice (Java, Python, Node.js).
- `acks: all` guarantees durability across in-sync replicas.
- Returns **HTTP 202 Accepted** after submitting the event asynchronously.

## Sample Request
```http
POST http://localhost:8081/api/events/students
Content-Type: application/json

{
  "studentId": 1,
  "name": "Aarav Sharma",
  "department": "Computer Science",
  "email": "aarav.sharma@college.edu"
}
```

## Sample Response
```json
{
  "status": "PUBLISHED",
  "topic": "student-events",
  "event": {
    "studentId": 1,
    "name": "Aarav Sharma",
    "department": "Computer Science",
    "email": "aarav.sharma@college.edu",
    "eventType": "STUDENT_REGISTERED",
    "eventTimestamp": "2026-12-30T08:45:00Z"
  }
}
```

## How to Run
```powershell
cd Day-12-Kafka\exercises\Exercise-3\kafka-producer
mvn test
mvn spring-boot:run
```
