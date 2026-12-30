# Day 11 — Circuit Breaker using Resilience4J

## 1. Day & Topic
- **Day:** 11 (Backend Track)
- **Topic:** Fault-Tolerant Microservices — Circuit Breaker Pattern using Resilience4J

## 2. Objective
Protect inter-service HTTP calls from cascading failures by integrating **Resilience4J** with **Spring Cloud OpenFeign** and **Spring Boot Actuator** inside `student-service`, verifying graceful fallback responses, and observing `CLOSED → OPEN → HALF_OPEN → CLOSED` state transitions.

## 3. Concepts
- Cascading failures & fail-fast design in distributed systems
- Circuit Breaker states (`CLOSED`, `OPEN`, `HALF_OPEN`)
- Count-based sliding window, minimum call threshold, failure rate threshold
- Wait duration in open state & half-open probe calls
- Graceful degradation via fallback methods (`CallNotPermittedException` vs runtime exceptions)
- Optional Retry & TimeLimiter resilience patterns
- Actuator observability (`/actuator/health`, `/actuator/circuitbreakers`, `/actuator/circuitbreakerevents`)

## 4. Exercises List
| Exercise | Title | Folder |
|---|---|---|
| Exercise 1 | Integrate Resilience4J into Student Service | [Exercise-1](exercises/Exercise-1/) |
| Exercise 2 | Configure circuit breaker, failure threshold, wait duration, fallback method | [Exercise-2](exercises/Exercise-2/) |
| Exercise 3 | Simulate Course Service failure | [Exercise-3](exercises/Exercise-3/) |
| Exercise 4 | Verify fallback response | [Exercise-4](exercises/Exercise-4/) |
| Exercise 5 | Observe circuit breaker states (`CLOSED`, `OPEN`, `HALF_OPEN`) | [Exercise-5](exercises/Exercise-5/) |

## 5. Problem Statements
1. **Exercise 1:** Integrate Resilience4J into Student Service (`8081`) calling Course Service (`8082`) via OpenFeign.
2. **Exercise 2:** Configure `courseServiceCircuitBreaker` (`failureRateThreshold: 50`, `slidingWindowSize: 6`, `minimumNumberOfCalls: 4`, `waitDurationInOpenState: 15s`, `permittedNumberOfCallsInHalfOpenState: 3`, `registerHealthIndicator: true`) and implement a fallback method.
3. **Exercise 3:** Simulate Course Service failure using a toggle endpoint or by stopping the service, then send sequential requests to trip the breaker.
4. **Exercise 4:** Verify the fallback response contract (`fallback: true`, graceful message) using JSON examples and an automated JUnit 5 test.
5. **Exercise 5:** Observe all three circuit breaker states via Actuator endpoints and capture snapshots.

## 6. Technologies & Dependencies
- Java 17, Maven
- Spring Boot `3.3.5`, Spring Cloud `2023.0.3`
- `spring-cloud-starter-openfeign`
- `spring-cloud-starter-circuitbreaker-resilience4j`
- `resilience4j-spring-boot3` (`2.2.0`)
- `spring-boot-starter-aop`
- `spring-boot-starter-actuator`
- JUnit 5, Spring Boot Test, Mockito, AssertJ

## 7. Solution Explanation
`StudentCourseService` wraps outbound OpenFeign calls to `CourseClient` with `@CircuitBreaker(name = "courseServiceCircuitBreaker", fallbackMethod = "getCourseFallback")`. When Course Service fails at least 50% of calls across a minimum of 4 calls (window size 6), the breaker opens for 15 seconds. During `OPEN`, requests fail fast with `CallNotPermittedException` and immediately invoke the fallback method. After 15 seconds, the breaker transitions to `HALF_OPEN` and permits 3 probe calls to confirm recovery before returning to `CLOSED`.

## 8. Important Files
- `exercises/Exercise-1/student-service/pom.xml`
- `exercises/Exercise-2/student-service-config/src/main/resources/application.yml`
- `exercises/Exercise-2/student-service-config/src/main/java/com/wtn/student/service/StudentCourseService.java`
- `exercises/Exercise-3/course-service/src/main/java/com/wtn/course/controller/CourseController.java`
- `exercises/Exercise-3/trigger-failures.ps1` & `trigger-failures.sh`
- `exercises/Exercise-4/fallback-verification/src/test/java/com/wtn/fallback/service/StudentCourseServiceFallbackTest.java`
- `exercises/Exercise-5/monitor-circuit-breaker.ps1`
- `exercises/Exercise-5/state-transition-guide.md`

## 9. Steps to Run
1. **Start Course Service (`8082`):**
   ```powershell
   cd Day-11-Circuit-Breaker\exercises\Exercise-3\course-service
   mvn spring-boot:run
   ```
2. **Start Student Service (`8081`):**
   ```powershell
   cd Day-11-Circuit-Breaker\exercises\Exercise-2\student-service-config
   mvn spring-boot:run
   ```
3. **Run Fallback Unit Tests:**
   ```powershell
   cd Day-11-Circuit-Breaker\exercises\Exercise-4\fallback-verification
   mvn test
   ```
4. **Trigger Failures & Monitor States:**
   ```powershell
   .\Day-11-Circuit-Breaker\exercises\Exercise-3\trigger-failures.ps1 -EnableFailureFirst -CallCount 8
   .\Day-11-Circuit-Breaker\exercises\Exercise-5\monitor-circuit-breaker.ps1
   ```

## 10. Expected Output
- Healthy calls return `fallback: false` and live course details (e.g., `CS301` for Aarav Sharma).
- Failed calls return `fallback: true` and `"Course Service is temporarily unavailable. Returning fallback data."`.
- After 4 failures, `/actuator/circuitbreakers` reports `"state": "OPEN"`.
- After disabling failure simulation and waiting 15s, 3 successful probe calls transition the breaker `OPEN → HALF_OPEN → CLOSED`.
- `mvn test` in Exercise 4 passes all 3 unit/integration tests.

## 11. Sample API Requests & Responses
**Request:** `GET http://localhost:8081/api/students/1/with-course`

**Response (Fallback):**
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "Computer Science",
  "email": "aarav.sharma@college.edu",
  "marks": 88.5,
  "course": {
    "id": 0,
    "code": "FALLBACK",
    "name": "Course Service Unavailable",
    "department": "Computer Science",
    "credits": 0
  },
  "fallback": true,
  "message": "Course Service is temporarily unavailable. Returning fallback data."
}
```

**Toggle Failure:** `POST http://localhost:8082/api/courses/simulate-failure?enabled=true`

## 12. Screenshots Section
Capture and attach these screenshots after running locally:
1. `docs/screenshots/01-normal-response.png` — Live response with `fallback: false`
2. `docs/screenshots/02-failure-triggered-open.png` — `trigger-failures.ps1` output showing `CLOSED → OPEN`
3. `docs/screenshots/03-actuator-health-open.png` — `/actuator/health` & `/actuator/circuitbreakers` JSON
4. `docs/screenshots/04-half-open-recovered.png` — `monitor-circuit-breaker.ps1` showing recovery to `CLOSED`
5. `docs/screenshots/05-junit-fallback-test.png` — `mvn test` passing in Exercise 4

## 13. What I Learned
- Why `spring-boot-starter-aop` is essential for annotation-based Resilience4J proxies.
- How `slidingWindowSize`, `minimumNumberOfCalls`, `failureRateThreshold`, `waitDurationInOpenState`, and `permittedNumberOfCallsInHalfOpenState` interact mathematically.
- How to ignore business/client exceptions (like `IllegalArgumentException`) so they do not falsely trip the circuit breaker.
- How to write clean fallback contracts and validate state transitions automatically with JUnit 5.
