# Exercise 1 — Monolithic Student Management Application

## Overview

This exercise builds a single, deployable Spring Boot **monolithic** application (`student-management-monolith`) running on port `8080`. It organizes four domain modules inside one codebase, one JVM process, and one shared relational database:

1. **Department Module** (`com.wtn.monolith.department`) — Manages academic departments, HODs, and buildings.
2. **Student Module** (`com.wtn.monolith.student`) — Manages student records (`studentId`, `studentName`, `department`, `email`, `marks`).
3. **Course Module** (`com.wtn.monolith.course`) — Manages courses offered by departments.
4. **Marks Module** (`com.wtn.monolith.marks`) — Manages exam scores, semesters, and auto-calculated grades linked to students and courses.

## Why It Is a Monolith

- All four modules are packaged into a **single executable JAR** (`student-management-monolith-1.0.0.jar`).
- All four modules share **one database** (`student_monolith_db`) with cross-table foreign keys (`students.department_id -> departments.department_id`, `courses.department_id -> departments.department_id`, `marks.student_id -> students.student_id`, `marks.course_id -> courses.course_id`).
- Services call each other directly **in memory** via Spring dependency injection (for example, `MarksService` injects `StudentService` and `CourseService`).

## Sample Input & Output

### GET `/api/students`
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "Computer Science",
    "email": "aarav.sharma@college.edu",
    "marks": 88.5,
    "departmentRef": {
      "departmentId": 1,
      "departmentName": "Computer Science",
      "hodName": "Dr. Rajesh Kumar",
      "building": "Block A"
    }
  }
]
```

### POST `/api/students`
Request body:
```json
{
  "studentName": "Vikram Mehta",
  "department": "Computer Science",
  "email": "vikram.mehta@college.edu",
  "marks": 84.0
}
```
Response (`201 Created`):
```json
{
  "studentId": 6,
  "studentName": "Vikram Mehta",
  "department": "Computer Science",
  "email": "vikram.mehta@college.edu",
  "marks": 84.0,
  "departmentRef": {
    "departmentId": 1,
    "departmentName": "Computer Science",
    "hodName": "Dr. Rajesh Kumar",
    "building": "Block A"
  }
}
```

### POST `/api/marks`
Request body:
```json
{
  "student": { "studentId": 1 },
  "course": { "courseId": 1 },
  "score": 91.0,
  "semester": "Sem-6"
}
```
Response (`201 Created`): Grade is automatically computed as `"A+"`.

## How to Run

### Option A — Default H2 In-Memory Database (Zero Setup)
```bash
cd Day-07-Introduction-to-Microservices/exercises/Exercise-1
mvn spring-boot:run
```
- API base URL: `http://localhost:8080`
- H2 Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:student_monolith_db`, User: `sa`, Password: empty)

### Option B — MySQL Database
1. Run `sql/mysql-schema.sql` and `sql/mysql-data.sql` in MySQL.
2. Update credentials in `src/main/resources/application-mysql.properties` if needed.
3. Start with the `mysql` profile:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```
