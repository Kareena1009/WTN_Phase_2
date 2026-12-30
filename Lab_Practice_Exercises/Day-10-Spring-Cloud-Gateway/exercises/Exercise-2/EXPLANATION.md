# Exercise 2: Configure Gateway Routing

## Objective
Route all external requests through port `8080`:
- `/api/students/**` → `lb://STUDENT-SERVICE`
- `/api/courses/**` → `lb://COURSE-SERVICE`
- `/api/marks/**` → `lb://MARKS-SERVICE`

Includes global CORS configuration for React (`5173`) and Angular (`4200`) plus a `LoggingGlobalFilter`.

## Instructions to Execute
```bash
mvn spring-boot:run
```
