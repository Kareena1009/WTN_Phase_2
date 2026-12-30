# Day 13: GenAI and Backend Evaluation

## 1. Day Number and Topic Name
**Day 13 — GenAI and Backend Evaluation**

## 2. Objective of the Day
Apply Generative AI effectively for REST API test generation, exception debugging, SQL query synthesis with human verification, service code review, and complete the **Backend Mini Project** integrating every backend technology from Days 01–12.

## 3. Concepts Covered
- GenAI-assisted JUnit/MockMvc test case generation
- Exception root-cause analysis & debugging checklists
- SQL query generation & edge-case verification
- Code review & clean refactoring
- End-to-End Microservices Backend Mini Project (Eureka, Gateway, OpenFeign, Resilience4J, Kafka, JPA, Validation, OpenAPI, Testing)

## 4. Exercises Included
- **Exercise 1**: GenAI REST API test cases (`exercises/Exercise-1`)
- **Exercise 2**: GenAI exception explanation & debugging (`exercises/Exercise-2`)
- **Exercise 3**: GenAI SQL queries & verification (`exercises/Exercise-3`)
- **Exercise 4**: GenAI service code review (`exercises/Exercise-4`)
- **Exercise 5**: Backend Mini Project (`exercises/Exercise-5/student-management-microservices`)

## 5. Problem Statements
- **Exercise 1–4**: Leverage GenAI for test cases, debugging, SQL, and code review with human verification.
- **Exercise 5**: Build the complete Student Management Microservices Backend Mini Project.

## 6. Technologies and Dependencies Used
- Java 17, Spring Boot 3.3.5, Spring Cloud 2023.0.3
- Eureka, API Gateway, OpenFeign, Resilience4J, Apache Kafka, Spring Data JPA (H2/MySQL), Springdoc OpenAPI, JUnit 5, Mockito

## 7. Explanation of the Solution
Exercises 1–4 pair GenAI prompts/outputs with rigorous engineering verification. Exercise 5 unifies all backend services behind `api-gateway` (`8080`) with CORS enabled for both the React (`5173`) and Angular (`4200`) frontends.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/StudentApiGenAiTests.java` — Executable MockMvc tests
- `exercises/Exercise-3/verified-queries.sql` — Verified analytical SQL queries
- `exercises/Exercise-4/AfterStudentService.java` — Refactored service class
- `exercises/Exercise-5/student-management-microservices/` — Full 5-module Maven backend

## 9. Steps to Run the Application
```bash
cd exercises/Exercise-5/student-management-microservices
mvn test
```

## 10. Expected Output
All 5 modules compile cleanly; running the stack exposes unified endpoints at `http://localhost:8080/api/students`, `/api/courses`, and `/api/marks`.

## 11. Sample API Requests and Responses
`GET http://localhost:8080/api/students/1/details` → Returns Aarav Sharma's profile + recommended Computer Science courses.

## 12. Screenshots Section
Capture Eureka dashboard (`8761`), Swagger UI (`8081/swagger-ui.html`), and Postman collection execution.

## 13. What I Learned
- GenAI speeds up boilerplate, SQL, and test generation, but human verification is essential for edge cases, NULL handling, and architectural boundaries.
