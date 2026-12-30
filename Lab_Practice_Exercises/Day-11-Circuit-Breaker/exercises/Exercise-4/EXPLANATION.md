# Exercise 4 — Verify Fallback Response

## Objective
Validate graceful degradation when `CourseClient` fails using a structured `FallbackResponse` DTO, documented JSON contracts (`HTTP 200` partial degradation vs `HTTP 503`), and automated **JUnit 5 + Spring Boot Test** assertions.

## HTTP 200 vs HTTP 503 Design Choice
- **HTTP 200 (`status: "DEGRADED"`, `fallback: true`)** — used here so dashboards (React/Angular) can still render student details while showing a non-blocking banner for unavailable course details.
- **HTTP 503 (`Service Unavailable`)** — preferred for strict backend-to-backend callers or APIs where partial responses must trigger upstream retries/alerts.

## Automated Tests Included
`StudentCourseServiceFallbackTest.java` tests 3 scenarios:
1. Live course returned (`fallback: false`, `status: "OK"`).
2. Course Service exception triggers fallback (`fallback: true`, exact message `"Course Service is temporarily unavailable. Returning fallback data."`).
3. 4 consecutive failures trip `courseServiceCircuitBreaker` from `CLOSED` to `OPEN`, and the 5th call fails fast with `CallNotPermittedException`.

## How to Run
```powershell
cd Day-11-Circuit-Breaker\exercises\Exercise-4\fallback-verification
mvn test
```

## Sample Expected Output
```text
[INFO] Tests run: 3, Failures: 0, Errors: 0, Skipped: 0 -- in com.wtn.fallback.service.StudentCourseServiceFallbackTest
[INFO] BUILD SUCCESS
```
