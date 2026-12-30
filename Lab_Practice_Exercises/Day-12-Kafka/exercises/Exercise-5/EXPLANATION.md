# Exercise 5 — Create a Kafka Consumer

## Objective
Create a resilient Spring Boot Kafka Consumer (`kafka-consumer/`, port `8083`) listening on topic `student-events` in consumer group `marks-group`.

## Key Features
- `ErrorHandlingDeserializer` wraps `JsonDeserializer` so corrupt JSON messages do not cause infinite consumer crash loops.
- `JsonDeserializer.TRUSTED_PACKAGES = "com.wtn.*"` protects against unsafe deserialization.
- `USE_TYPE_INFO_HEADERS = false` + `VALUE_DEFAULT_TYPE = StudentRegisteredEvent` decouples producer & consumer package names.
- `DefaultErrorHandler` retries transient errors twice (`1s` backoff) before logging and skipping.

## How to Run
```powershell
cd Day-12-Kafka\exercises\Exercise-5\kafka-consumer
mvn spring-boot:run
```

## Sample Console Output
```text
INFO  StudentEventConsumer : Consumed student event [partition=2, offset=0]: StudentRegisteredEvent[studentId=1, name=Aarav Sharma, department=Computer Science, email=aarav.sharma@college.edu, eventType=STUDENT_REGISTERED, eventTimestamp=2026-12-30T08:45:01Z]
```
