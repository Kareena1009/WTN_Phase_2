# Day 04: Exception Handling and REST API Validation

## 1. Day Number and Topic Name
**Day 04 — Exception Handling and REST API Validation**

## 2. Objective of the Day
Implement clean, centralized error handling and declarative input validation in Spring Boot REST APIs so clients receive meaningful HTTP status codes and structured JSON error responses.

## 3. Concepts Covered
- Custom Runtime Exceptions (`StudentNotFoundException`, `DuplicateStudentException`, `InvalidMarksException`)
- `@RestControllerAdvice` / `@ControllerAdvice` and `@ExceptionHandler`
- Standardized `ApiErrorResponse` DTO
- Jakarta Bean Validation (`@Valid`, `@NotBlank`, `@Size`, `@Email`, `@NotNull`, `@DecimalMin`, `@DecimalMax`)
- Handling `MethodArgumentNotValidException`

## 4. Exercises Included
- **Exercise 1**: Custom Exceptions (`exercises/Exercise-1`)
- **Exercise 2**: Global Exception Handling (`exercises/Exercise-2`)
- **Exercise 3**: `@Valid` Request Body Validation (`exercises/Exercise-3`)

## 5. Problem Statements
- **Exercise 1**: Create `StudentNotFoundException`, `DuplicateStudentException`, and `InvalidMarksException`.
- **Exercise 2**: Implement global exception handling using `@ControllerAdvice` / `@RestControllerAdvice` and `@ExceptionHandler`.
- **Exercise 3**: Enforce non-empty student name, valid email, and marks between 0 and 100 using `@Valid` and validation annotations.

## 6. Technologies and Dependencies Used
- Java 17
- Spring Boot 3.3.5 (`spring-boot-starter-web`, `spring-boot-starter-validation`)
- Maven

## 7. Explanation of the Solution
Exercise 1 introduces domain exceptions; Exercise 2 centralizes exception-to-HTTP mapping in `GlobalExceptionHandler`; Exercise 3 adds declarative Jakarta Bean Validation annotations on `Student` and maps `MethodArgumentNotValidException` into a field-level `validationErrors` map.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/.../exception/` — Custom exception classes
- `exercises/Exercise-2/.../exception/GlobalExceptionHandler.java` — Centralized `@RestControllerAdvice`
- `exercises/Exercise-3/.../model/Student.java` — Validation-annotated DTO
- `exercises/Exercise-3/Day-04-Validation.postman_collection.json` — Postman test suite

## 9. Steps to Run the Application
```bash
cd exercises/Exercise-3   # or Exercise-1 / Exercise-2
mvn spring-boot:run
```

## 10. Expected Output
Valid requests return `200 OK` or `201 Created`; invalid inputs return `400 Bad Request` with `validationErrors`; missing IDs return `404 Not Found`; duplicate emails return `409 Conflict`.

## 11. Sample API Requests and Responses
- `POST /students` with `marks: 150` → `400 Bad Request` (`"marks": "Marks must not exceed 100"`)
- `GET /students/999` → `404 Not Found` (`"Student not found with ID: 999"`)

## 12. Screenshots Section
Capture Postman responses for `400 Validation Failed`, `404 Not Found`, `409 Conflict`, and `201 Created`.

## 13. What I Learned
- Keeping exception mapping in `@RestControllerAdvice` eliminates repetitive `try/catch` blocks across controllers.
- `@Valid` catches malformed payloads before business logic executes.
