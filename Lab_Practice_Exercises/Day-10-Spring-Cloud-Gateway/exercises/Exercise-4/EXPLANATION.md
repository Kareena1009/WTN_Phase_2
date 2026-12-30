# Exercise 4: Test Service Discovery-Based Routing

## Objective
Enable automatic dynamic route generation from Eureka service IDs using `spring.cloud.gateway.discovery.locator.enabled=true` and `lower-case-service-id=true`.

## How It Works
With [application-discovery-locator.yml](./application-discovery-locator.yml), Spring Cloud Gateway automatically maps `/<service-id>/**` to `lb://<SERVICE-ID>`:
- `http://localhost:8080/student-service/api/students` → `STUDENT-SERVICE`
- `http://localhost:8080/course-service/api/courses` → `COURSE-SERVICE`
- `http://localhost:8080/marks-service/api/marks/student/1` → `MARKS-SERVICE`

## Test Commands
```bash
curl http://localhost:8080/student-service/api/students
curl http://localhost:8080/course-service/api/courses
curl http://localhost:8080/marks-service/api/marks/student/1
```
