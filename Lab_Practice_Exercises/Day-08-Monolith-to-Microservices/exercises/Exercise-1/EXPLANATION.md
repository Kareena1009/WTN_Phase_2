# Exercise 1 — Create Independent Spring Boot Projects

## Overview

The Day 07 monolith is decomposed into three standalone, independently buildable Spring Boot microservices:

| Service | Project Folder | `spring.application.name` | Port | Database |
| --- | --- | --- | :---: | --- |
| Student Service | `student-service/` | `STUDENT-SERVICE` | `8081` | `student_service_db` |
| Course Service | `course-service/` | `COURSE-SERVICE` | `8082` | `course_service_db` |
| Marks Service | `marks-service/` | `MARKS-SERVICE` | `8083` | `marks_service_db` |

Each project has its own `pom.xml`, main application class, decoupled domain entity (no cross-module `@ManyToOne` JPA links), `application.properties`, and status endpoint (`/api/<resource>/status`).

## Sample Input & Output

- `GET http://localhost:8081/api/students/status`
```json
{
  "service": "STUDENT-SERVICE",
  "port": "8081",
  "database": "student_service_db",
  "status": "UP"
}
```
- `GET http://localhost:8082/api/courses/status` → `"port": "8082"`, `"database": "course_service_db"`
- `GET http://localhost:8083/api/marks/status` → `"port": "8083"`, `"database": "marks_service_db"`

## How to Run (3 separate terminals)

```bash
cd Day-08-Monolith-to-Microservices/exercises/Exercise-1/student-service && mvn spring-boot:run
cd Day-08-Monolith-to-Microservices/exercises/Exercise-1/course-service  && mvn spring-boot:run
cd Day-08-Monolith-to-Microservices/exercises/Exercise-1/marks-service   && mvn spring-boot:run
```
