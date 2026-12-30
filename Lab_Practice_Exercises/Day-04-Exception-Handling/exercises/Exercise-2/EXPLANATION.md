# Exercise 2: Global Exception Handling with `@RestControllerAdvice`

## Objective
Move exception handling out of individual controllers into a centralized `GlobalExceptionHandler` annotated with `@RestControllerAdvice` and `@ExceptionHandler`.

## Key Improvements over Exercise 1
- Controllers remain clean and focused on HTTP routing.
- Consistent `ApiErrorResponse` JSON contract with `timestamp`, `status`, `error`, `message`, `path`.
- Catch-all `@ExceptionHandler(Exception.class)` prevents raw stack traces from leaking to API clients.

## Instructions to Execute
```bash
mvn spring-boot:run
```

## Sample Output (`GET http://localhost:8080/students/404`)
```json
{
  "timestamp": "2026-12-30T14:25:12.001",
  "status": 404,
  "error": "Not Found",
  "message": "Student not found with ID: 404",
  "path": "/students/404",
  "validationErrors": null
}
```
