# Exercise 7: Integrate Kafka with Student Service and Marks Service

## Event-Driven Workflow

```mermaid
sequenceDiagram
    participant Client
    participant StudentService as Student Service (:8081)
    participant Kafka as Kafka Topic (student-events)
    participant MarksService as Marks Service (:8083)

    Client->>StudentService: POST /api/students
    StudentService->>Kafka: Publish StudentRegisteredEvent
    StudentService-->>Client: 201 Created
    Kafka->>MarksService: @KafkaListener receives event
    MarksService->>MarksService: Initialize MarksRecord (PENDING_EVALUATION)
```

## Instructions to Execute
1. Start Kafka broker:
   ```bash
   docker compose up -d
   ```
2. Start Marks Service (`8083`) and Student Service (`8081`) in separate terminals:
   ```bash
   cd marks-service && mvn spring-boot:run
   cd student-service && mvn spring-boot:run
   ```
3. Register a student:
   ```bash
   curl -X POST http://localhost:8081/api/students -H "Content-Type: application/json" -d '{"studentName":"Aarav Sharma","department":"Computer Science","email":"aarav.sharma@college.edu"}'
   ```
4. Verify Marks Service auto-created the record:
   ```bash
   curl http://localhost:8083/api/marks
   ```
