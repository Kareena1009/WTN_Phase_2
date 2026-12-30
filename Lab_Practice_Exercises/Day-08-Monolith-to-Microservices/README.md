# Day 08: Convert Monolith into Microservices

## 1. Day Number and Topic Name
**Day 08 — Convert Monolith into Microservices**

## 2. Objective of the Day
Decompose the monolithic Student Management application into three independently deployable Spring Boot microservices with isolated databases and independent REST APIs.

## 3. Concepts Covered
- Service decomposition by business domain (Student `:8081`, Course `:8082`, Marks `:8083`)
- Independent Maven projects & ports
- Separate REST controllers, services, and repositories
- Database-per-Service pattern (no cross-service foreign keys)
- Independent API testing via Postman & PowerShell

## 4. Exercises Included
- **Exercise 1**: Create three independent Spring Boot projects (`exercises/Exercise-1`)
- **Exercise 2**: Create separate REST controllers and service classes (`exercises/Exercise-2`)
- **Exercise 3**: Configure separate databases/schemas (`exercises/Exercise-3`)
- **Exercise 4**: Test each service independently using Postman (`exercises/Exercise-4`)

## 5. Problem Statements
- **Exercise 1**: Create Student Service (8081), Course Service (8082), and Marks Service (8083).
- **Exercise 2**: Implement independent REST controllers and service layers for each service.
- **Exercise 3**: Configure isolated databases/schemas per service.
- **Exercise 4**: Test all three services independently using Postman.

## 6. Technologies and Dependencies Used
- Java 17, Spring Boot 3.3.5 (`spring-boot-starter-web`, `spring-boot-starter-data-jpa`)
- H2 In-Memory DB & MySQL Connector/J
- Postman & PowerShell

## 7. Explanation of the Solution
Each service runs in its own JVM process on a dedicated port (`8081`, `8082`, `8083`) and owns its own database schema (`student_service_db`, `course_service_db`, `marks_service_db`).

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/` — Base Spring Boot projects on ports 8081, 8082, 8083
- `exercises/Exercise-2/` — Full CRUD controllers & services for Student, Course, and Marks
- `exercises/Exercise-3/microservices_databases.sql` — MySQL schemas + seed data
- `exercises/Exercise-4/Day-08-Microservices.postman_collection.json` — Postman collection

## 9. Steps to Run the Application
Run `mvn spring-boot:run` inside each of `student-service`, `course-service`, and `marks-service` under `exercises/Exercise-2/`.

## 10. Expected Output
- `http://localhost:8081/api/students` returns student JSON list
- `http://localhost:8082/api/courses` returns course JSON list
- `http://localhost:8083/api/marks` returns marks JSON list

## 11. Sample API Requests and Responses
- `GET http://localhost:8081/api/students` → `200 OK`
- `GET http://localhost:8082/api/courses` → `200 OK`
- `GET http://localhost:8083/api/marks` → `200 OK`

## 12. Screenshots Section
Capture Postman responses for all 3 ports (`8081`, `8082`, `8083`).

## 13. What I Learned
- Isolating databases per service eliminates tight schema coupling and enables independent scaling and deployment.
