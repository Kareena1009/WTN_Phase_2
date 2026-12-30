# Exercise 4: Test Each Microservice Independently Using Postman

## Objective
Verify that Student Service (`8081`), Course Service (`8082`), and Marks Service (`8083`) operate independently and expose their own REST endpoints.

## Instructions to Execute
1. Start all three services from `exercises/Exercise-2/` in separate terminals:
   ```bash
   cd student-service && mvn spring-boot:run
   cd course-service && mvn spring-boot:run
   cd marks-service && mvn spring-boot:run
   ```
2. Import [Day-08-Microservices.postman_collection.json](./Day-08-Microservices.postman_collection.json) into Postman, or run `.\test-all-services.ps1`.
