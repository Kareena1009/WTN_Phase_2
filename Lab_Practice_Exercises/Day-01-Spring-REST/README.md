# Day 01 — Spring REST API Fundamentals

## 1. Day Number and Topic Name
- **Day:** 01
- **Topic:** Spring REST API Fundamentals

## 2. Objective of the Day
Build a complete, runnable Spring Boot RESTful web service for Student Management from scratch and systematically verify all CRUD endpoints, HTTP methods, JSON serialization, and status codes using Postman and CLI scripts.

## 3. Concepts Covered
- REST architectural principles (statelessness, resource-based URIs, uniform interface)
- Spring MVC & `@RestController`, `@RequestMapping`, `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`
- `@PathVariable` and `@RequestBody` binding with Jackson JSON serialization
- Returning appropriate HTTP status codes (`200 OK`, `201 Created`, `204 No Content`, `404 Not Found`) via `ResponseEntity`
- Thread-safe in-memory storage (`ConcurrentHashMap`, `AtomicLong`)
- Automated API testing with Postman collections, PowerShell, and `curl`

## 4. Exercises Included
- **Exercise 1:** Create a Spring Boot Student Management REST application (`exercises/Exercise-1/`)
- **Exercise 2:** Test all endpoints using Postman, PowerShell, and `curl` (`exercises/Exercise-2/`)

## 5. Problem Statement for Each Exercise
- **Exercise 1:** Create a Spring Boot project containing a `Student` model (`studentId`, `studentName`, `department`, `email`, `marks`) and a `StudentController` implementing `GET /students`, `GET /students/{id}`, `POST /students`, `PUT /students/{id}`, and `DELETE /students/{id}` backed by a preloaded thread-safe in-memory store.
- **Exercise 2:** Test all CRUD endpoints using Postman (including negative `404 Not Found` cases), save an importable Postman collection, provide CLI test scripts, and document exact sample requests and responses.

## 6. Technologies and Dependencies Used
- Java 17
- Spring Boot 3.3.5
- Maven 3.x
- `spring-boot-starter-web` (Spring MVC, Jackson, Embedded Tomcat)
- `spring-boot-starter-test`
- Postman / PowerShell / `curl`

## 7. Explanation of the Solution
Exercise 1 follows a clean three-layer Spring architecture: `Student` (domain model) → `StudentService` (business logic and thread-safe `ConcurrentHashMap` preloaded with 5 realistic students) → `StudentController` (HTTP mapping and status-code handling). Exercise 2 exercises every route through a Postman v2.1 collection with chained `pm.test(...)` assertions, plus equivalent `test-endpoints.ps1` and `test-endpoints.sh` scripts.

## 8. Important Code Files and Their Purpose
| File | Purpose |
|---|---|
| `exercises/Exercise-1/pom.xml` | Maven build and Spring Boot 3.3.5 dependencies |
| `exercises/Exercise-1/src/main/java/com/wtn/day01/studentrest/StudentRestApplication.java` | Main entry point launching embedded Tomcat |
| `exercises/Exercise-1/src/main/java/com/wtn/day01/studentrest/model/Student.java` | Student domain POJO |
| `exercises/Exercise-1/src/main/java/com/wtn/day01/studentrest/service/StudentService.java` | Thread-safe in-memory CRUD service with 5 seeded students |
| `exercises/Exercise-1/src/main/java/com/wtn/day01/studentrest/controller/StudentController.java` | REST controller exposing `/students` endpoints |
| `exercises/Exercise-2/Day-01-Student-REST.postman_collection.json` | Importable Postman collection with test assertions |
| `exercises/Exercise-2/test-endpoints.ps1` | PowerShell endpoint test script |
| `exercises/Exercise-2/test-endpoints.sh` | Bash `curl` endpoint test script |
| `exercises/Exercise-2/sample-requests-responses.md` | Full documented HTTP samples |

## 9. Steps to Run the Application
```bash
cd Day-01-Spring-REST/exercises/Exercise-1
mvn spring-boot:run
```
Then, in another terminal or Postman:
- Import `exercises/Exercise-2/Day-01-Student-REST.postman_collection.json` and run the collection, **or**
- Run `.\test-endpoints.ps1` (Windows PowerShell) / `./test-endpoints.sh` (Bash).

## 10. Expected Output
- Server starts cleanly on `http://localhost:8080`.
- `GET /students` returns the 5 preloaded students (`Aarav Sharma`, `Priya Nair`, `Rohan Verma`, `Ananya Iyer`, `Karthik Reddy`).
- `POST` creates Student ID `6` with status `201 Created` and a `Location: /students/6` header.
- `PUT` updates Student ID `6` and returns `200 OK`.
- `DELETE` removes Student ID `6` and returns `204 No Content`.
- Operations against non-existent ID `999` return `404 Not Found`.

## 11. Sample API Requests and Responses
See the complete reference in `exercises/Exercise-2/sample-requests-responses.md`. Quick sample:
```http
POST http://localhost:8080/students
Content-Type: application/json

{
  "studentName": "Meera Krishnan",
  "department": "Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 89.5
}
```
Response (`201 Created`):
```json
{
  "studentId": 6,
  "studentName": "Meera Krishnan",
  "department": "Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 89.5
}
```

## 12. Screenshots
Recommended captures to attach after running locally:
1. Console output showing `Started StudentRestApplication` on port `8080`.
2. Postman Runner summary showing all 8 tests passing (`200`, `201`, `204`, and `404` assertions).
3. Sample `GET /students` JSON response in Postman.
4. `POST /students` response headers highlighting `Location: /students/6`.

## 13. What I Learned
- How Spring Boot auto-configures Tomcat, Jackson, and Spring MVC from `spring-boot-starter-web`.
- How to design resource-oriented REST URLs and return proper HTTP status codes using `ResponseEntity`.
- Why thread-safe collections (`ConcurrentHashMap` and `AtomicLong`) matter in concurrent web applications.
- How to automate API regression checks with Postman collection variables and JavaScript test scripts.
