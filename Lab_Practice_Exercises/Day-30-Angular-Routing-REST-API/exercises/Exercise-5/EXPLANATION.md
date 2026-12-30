# Exercise 5: Display Student Records from MySQL Through Backend API

## End-to-End Flow
1. Start MySQL and run `Day-02-Spring-Data-JPA/exercises/Exercise-1/studentdb_schema_and_data.sql` (or Day-13 `database/init.sql`).
2. Start the Spring Boot backend (`Day-02` or `Day-13` `api-gateway` + `student-service` on port `8080`).
3. Run the Angular app (Exercise-6) with `npx ng serve --proxy-config proxy.conf.json` (or direct CORS via `http://localhost:8080/api/students`).
4. Angular renders the MySQL records in the Students table.
