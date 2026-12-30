# Exercise 1 — Integrate Resilience4J into Student Service

## Objective
Integrate **Resilience4J** with **Spring Cloud OpenFeign** and **Spring Boot Actuator** inside `student-service` (port `8081`) so calls to `course-service` (`http://localhost:8082`) are protected by a circuit breaker.

## Key Dependencies Added (`pom.xml`)
- `spring-cloud-starter-openfeign` — declarative HTTP client (`CourseClient`)
- `spring-cloud-starter-circuitbreaker-resilience4j` — Spring Cloud Circuit Breaker abstraction backed by Resilience4J
- `resilience4j-spring-boot3` — Spring Boot 3 auto-configuration & Actuator integration
- `spring-boot-starter-aop` — required so `@CircuitBreaker` proxy interception works
- `spring-boot-starter-actuator` — exposes `/actuator/health`, `/actuator/circuitbreakers`, and `/actuator/circuitbreakerevents`

> **Why `spring-boot-starter-aop` is mandatory:** Without AOP, Spring cannot wrap `StudentCourseService` in a dynamic proxy, so `@CircuitBreaker` annotations are silently ignored!

## How It Works
1. `StudentController` exposes `GET /api/students` and `GET /api/students/{id}/with-course`.
2. `StudentCourseService.getStudentWithCourse(Long studentId)` is annotated with:
   ```java
   @CircuitBreaker(name = "courseServiceCircuitBreaker", fallbackMethod = "getCourseFallback")
   ```
3. When `CourseClient.getCourseByDepartment(...)` succeeds, the response returns `fallback: false`.
4. When `CourseClient` fails (connection refused, HTTP 5xx, timeout), Resilience4J records the failure and invokes `getCourseFallback(Long studentId, Throwable throwable)`.

## Sample Input & Output

### Request
```http
GET http://localhost:8081/api/students/1/with-course
```

### Response (when Course Service is UP)
```json
{
  "student": {
    "id": 1,
    "name": "Aarav Sharma",
    "department": "Computer Science",
    "email": "aarav.sharma@college.edu",
    "marks": 88.5
  },
  "course": {
    "id": 101,
    "code": "CS301",
    "name": "Data Structures and Algorithms",
    "department": "Computer Science",
    "credits": 4
  },
  "fallback": false,
  "message": "Fetched course details from Course Service."
}
```

### Response (when Course Service is DOWN)
```json
{
  "student": {
    "id": 1,
    "name": "Aarav Sharma",
    "department": "Computer Science",
    "email": "aarav.sharma@college.edu",
    "marks": 88.5
  },
  "course": {
    "id": 0,
    "code": "N/A",
    "name": "Course Service Unavailable",
    "department": "Computer Science",
    "credits": 0
  },
  "fallback": true,
  "message": "Course Service is temporarily unavailable. Returning fallback data."
}
```

## How to Run
```powershell
cd Day-11-Circuit-Breaker\exercises\Exercise-1\student-service
mvn spring-boot:run
```
Verify Actuator endpoint:
```powershell
Invoke-RestMethod http://localhost:8081/actuator/circuitbreakers | ConvertTo-Json -Depth 5
```
