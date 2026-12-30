# Day 12: Event-Driven Microservices using Apache Kafka

## 1. Day Number and Topic Name
**Day 12 — Event-Driven Microservices using Apache Kafka**

## 2. Objective of the Day
Implement asynchronous, event-driven communication between microservices using Apache Kafka producers, consumers, and the `student-events` topic.

## 3. Concepts Covered
- Apache Kafka Broker setup (KRaft mode via Docker Compose)
- Topic creation (`student-events` with 3 partitions)
- Spring Kafka Producer (`KafkaTemplate`, `JsonSerializer`)
- Spring Kafka Consumer (`@KafkaListener`, `JsonDeserializer`)
- End-to-end Student Registration → Marks Initialization event flow

## 4. Exercises Included
- **Exercise 1**: Set up Kafka and start broker (`exercises/Exercise-1`)
- **Exercise 2**: Create `student-events` topic (`exercises/Exercise-2`)
- **Exercise 3**: Create Kafka Producer (`exercises/Exercise-3`)
- **Exercise 4**: Send student registration event (`exercises/Exercise-4`)
- **Exercise 5**: Create Kafka Consumer (`exercises/Exercise-5`)
- **Exercise 6**: Receive and display student registration event (`exercises/Exercise-6`)
- **Exercise 7**: Integrate Kafka with Student Service and Marks Service (`exercises/Exercise-7`)

## 5. Problem Statements
- **Exercise 1–2**: Start Kafka broker and create `student-events`.
- **Exercise 3–6**: Build producer & consumer applications to publish and display registration events.
- **Exercise 7**: Connect Student Service (`8081`) and Marks Service (`8083`) asynchronously via `student-events`.

## 6. Technologies and Dependencies Used
- Java 17, Spring Boot 3.3.5, `spring-kafka`
- Apache Kafka 3.8.0 (Docker KRaft mode)

## 7. Explanation of the Solution
When a student registers in Student Service, it publishes a `StudentRegisteredEvent` to `student-events`. Marks Service listens to `student-events` via `@KafkaListener` and automatically initializes a `PENDING_EVALUATION` marks record without synchronous REST coupling.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/docker-compose.yml` — Single-node KRaft Kafka setup
- `exercises/Exercise-3/` — Standalone Kafka Producer
- `exercises/Exercise-5..6/` — Standalone Kafka Consumer + REST log viewer
- `exercises/Exercise-7/` — Full Student Service → Kafka → Marks Service integration

## 9. Steps to Run the Application
```bash
cd exercises/Exercise-7
docker compose up -d
# Terminal 1: cd marks-service && mvn spring-boot:run
# Terminal 2: cd student-service && mvn spring-boot:run
```

## 10. Expected Output
Posting to `http://localhost:8081/api/students` triggers a log in Marks Service and adds a record visible at `http://localhost:8083/api/marks`.

## 11. Sample API Requests and Responses
- `POST http://localhost:8081/api/students` → `201 Created`
- `GET http://localhost:8083/api/marks` → `[{"studentId":1,"studentName":"Aarav Sharma","status":"PENDING_EVALUATION"}]`

## 12. Screenshots Section
Capture Docker `kafka` container running, Producer `201` response, and Marks Service consumer console logs.

## 13. What I Learned
- Event-driven messaging decouples producer and consumer lifecycles: even if Marks Service is temporarily down, Kafka retains events until it recovers.
