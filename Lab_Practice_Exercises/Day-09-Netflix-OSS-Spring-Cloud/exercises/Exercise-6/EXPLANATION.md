# Exercise 6: Service-to-Service Communication with OpenFeign & Spring Cloud LoadBalancer

## Objective
Enable declarative REST calls from `STUDENT-SERVICE` to `COURSE-SERVICE` and `MARKS-SERVICE` using `@EnableFeignClients`, `@FeignClient`, and Spring Cloud LoadBalancer (no hardcoded hostnames or ports).

## Instructions to Execute
1. Run Exercise-1 (`eureka-server` :8761), Exercise-3 (`course-service` :8082), Exercise-4 (`marks-service` :8083).
2. Run this Exercise-6 `student-service` (`mvn spring-boot:run`).
3. Call `GET http://localhost:8081/api/students/1/details`.

## Sample Output
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "Computer Science",
  "course": {
    "studentId": 1,
    "courseCode": "CS301",
    "courseName": "Spring Boot & Microservices",
    "servedByInstancePort": "8082"
  },
  "marks": {
    "studentId": 1,
    "score": 88.5,
    "grade": "A"
  }
}
```
