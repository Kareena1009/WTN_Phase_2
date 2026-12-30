# Exercise 3: REST API Validation with `@Valid`

## Objective
Validate incoming Student JSON payloads using `spring-boot-starter-validation` annotations (`@NotBlank`, `@Size`, `@Email`, `@NotNull`, `@DecimalMin`, `@DecimalMax`) and `@Valid`, returning structured field-level error messages via `@RestControllerAdvice`.

## Instructions to Execute
```bash
mvn spring-boot:run
```

## Sample Input & Output

### Invalid Request (`POST http://localhost:8080/students`)
```json
{
  "studentName": "",
  "department": "",
  "email": "bad-email",
  "marks": 120
}
```
**Response (`400 Bad Request`):**
```json
{
  "timestamp": "2026-12-30T14:30:00.120",
  "status": 400,
  "error": "Validation Failed",
  "message": "One or more fields failed validation",
  "path": "/students",
  "validationErrors": {
    "studentName": "Student name cannot be empty",
    "department": "Department is required",
    "email": "Email must be valid (e.g. name@college.edu)",
    "marks": "Marks must not exceed 100"
  }
}
```
