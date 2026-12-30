# Exercise 3: Configure Separate Databases or Schemas

## Objective
Implement the **Database-per-Service** pattern so each microservice owns its private schema (`student_service_db`, `course_service_db`, `marks_service_db`) with zero cross-database foreign keys.

## Architecture Diagram

```mermaid
flowchart LR
    SS["Student Service (:8081)"] --> SDB[("student_service_db")]
    CS["Course Service (:8082)"] --> CDB[("course_service_db")]
    MS["Marks Service (:8083)"] --> MDB[("marks_service_db")]
```

## Setup Instructions
1. Execute [microservices_databases.sql](./microservices_databases.sql) in MySQL Workbench or CLI:
   ```bash
   mysql -u root -p < microservices_databases.sql
   ```
2. Copy each service's `*-mysql.properties` into `src/main/resources/application-mysql.properties` and run with `-Dspring-boot.run.profiles=mysql`.
