# Day 06: API Documentation using OpenAPI

## 1. Day Number and Topic Name
**Day 06 — API Documentation using OpenAPI**

## 2. Objective of the Day
Automatically generate interactive OpenAPI 3 documentation and a browser-based Swagger UI for the Student Management REST API using Springdoc OpenAPI.

## 3. Concepts Covered
- Springdoc OpenAPI (`springdoc-openapi-starter-webmvc-ui`)
- Global `OpenAPI` configuration (`Info`, `Contact`, `License`)
- Controller & endpoint annotations (`@Tag`, `@Operation`, `@Parameter`, `@ApiResponses`, `@ApiResponse`)
- Model documentation (`@Schema` with examples, `readOnly`, min/max bounds)
- Executing and testing endpoints from Swagger UI

## 4. Exercises Included
- **Exercise 1**: Integrate Springdoc OpenAPI (`exercises/Exercise-1`)
- **Exercise 2**: Document GET, POST, PUT, DELETE APIs (`exercises/Exercise-2`)
- **Exercise 3**: Add descriptions, parameters, response codes, and schemas (`exercises/Exercise-3`)
- **Exercise 4**: Open Swagger UI and execute APIs (`exercises/Exercise-4`)

## 5. Problem Statements
- **Exercise 1**: Integrate Springdoc OpenAPI into the Student Management application.
- **Exercise 2**: Document GET, POST, PUT, and DELETE APIs.
- **Exercise 3**: Add API descriptions, request parameters, response codes, and schemas.
- **Exercise 4**: Open Swagger UI and execute the APIs.

## 6. Technologies and Dependencies Used
- Java 17
- Spring Boot 3.3.5
- Springdoc OpenAPI 2.6.0 (`springdoc-openapi-starter-webmvc-ui`)
- Swagger UI & OpenAPI 3.0

## 7. Explanation of the Solution
Springdoc scans Spring MVC `@RestController` mappings and Jakarta validation annotations at runtime to serve `/v3/api-docs` and Swagger UI at `/swagger-ui.html`. `@Tag`, `@Operation`, `@Parameter`, `@ApiResponse`, and `@Schema` enrich the generated spec with business descriptions and realistic examples.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/.../config/OpenApiConfig.java` — Global OpenAPI metadata bean
- `exercises/Exercise-2/.../controller/StudentController.java` — `@Tag` and `@Operation` on CRUD endpoints
- `exercises/Exercise-3/.../model/Student.java` — `@Schema` field documentation
- `exercises/Exercise-4/openapi-student-api.yaml` — Exported OpenAPI 3.0.1 specification

## 9. Steps to Run the Application
```bash
cd exercises/Exercise-3
mvn spring-boot:run
```
Open `http://localhost:8080/swagger-ui.html`.

## 10. Expected Output
Swagger UI renders the **Students** tag with all 5 endpoints, interactive **Try it out** buttons, and **Student** / **ErrorResponse** schemas.

## 11. Sample API Requests and Responses
- `GET /v3/api-docs` → Returns complete OpenAPI JSON spec.
- `GET /api/students?department=Computer%20Science` → `200 OK` with filtered students.

## 12. Screenshots Section
Capture Swagger UI overview, expanded `POST /api/students` Try-it-out execution, and `Schemas` section.

## 13. What I Learned
- Keeping API documentation in annotations next to controller code prevents docs from drifting out of sync with the implementation.
