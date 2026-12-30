# Exercise 1: Custom Exceptions in Spring Boot

## Objective
Create three domain-specific runtime exceptions for the Student Management System:
1. `StudentNotFoundException` (404 Not Found)
2. `DuplicateStudentException` (409 Conflict)
3. `InvalidMarksException` (400 Bad Request)

## Instructions to Execute
```bash
mvn spring-boot:run
```

## Sample Input & Output

### 1. Trigger `StudentNotFoundException`
```bash
curl http://localhost:8080/students/99
```
```json
{
  "timestamp": "2026-12-30T14:20:00.123",
  "status": 404,
  "error": "Not Found",
  "message": "Student not found with ID: 99"
}
```

### 2. Trigger `DuplicateStudentException`
```bash
curl -X POST http://localhost:8080/students -H "Content-Type: application/json" -d '{"studentName":"Aarav Copy","department":"CS","email":"aarav.sharma@college.edu","marks":80}'
```
```json
{
  "timestamp": "2026-12-30T14:21:10.456",
  "status": 409,
  "error": "Conflict",
  "message": "A student already exists with email: aarav.sharma@college.edu"
}
```

### 3. Trigger `InvalidMarksException`
```bash
curl -X POST http://localhost:8080/students -H "Content-Type: application/json" -d '{"studentName":"Test","department":"CS","email":"test@college.edu","marks":125}'
```
```json
{
  "timestamp": "2026-12-30T14:22:00.789",
  "status": 400,
  "error": "Bad Request",
  "message": "Invalid marks: 125.0. Marks must be between 0 and 100."
}
```
