# Exercise 4: Open Swagger UI and Execute the APIs

## Objective
Launch the documented Student Management application, open Swagger UI in a browser, and execute every CRUD endpoint interactively using **Try it out**.

## Step-by-Step Execution Guide
1. Start the Exercise-3 Spring Boot application:
   ```bash
   cd ../Exercise-3
   mvn spring-boot:run
   ```
2. Open your browser at:
   `http://localhost:8080/swagger-ui.html`
3. Verify the raw OpenAPI 3 specification at:
   `http://localhost:8080/v3/api-docs` (or `http://localhost:8080/v3/api-docs.yaml`).
4. Execute operations in Swagger UI:
   - **GET `/api/students`** → Click **Try it out** → **Execute** → Expect `200 OK` with 3 seeded students.
   - **POST `/api/students`** → Click **Try it out** → Use sample JSON (`Rohan Verma`, `Information Technology`, `rohan.verma@college.edu`, `76.0`) → **Execute** → Expect `201 Created`.
   - **GET `/api/students/{id}`** → Enter `99` → **Execute** → Expect `404 Not Found` matching `ErrorResponse` schema.
   - **PUT `/api/students/{id}`** → Update ID `1` marks to `91.0` → Expect `200 OK`.
   - **DELETE `/api/students/{id}`** → Delete ID `4` → Expect `204 No Content`.

## Exported Specification
See [openapi-student-api.yaml](./openapi-student-api.yaml) for the complete OpenAPI 3.0.1 contract.
