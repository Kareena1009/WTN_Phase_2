# Student Management Microservices — Backend Mini Project

## Modules
1. `eureka-server` (`8761`) — Service Discovery
2. `api-gateway` (`8080`) — Central Gateway + CORS (`5173`, `4200`)
3. `student-service` (`8081`) — CRUD, Validation, OpenAPI, OpenFeign, Resilience4J, Kafka Producer, Unit Tests
4. `course-service` (`8082`) — Course CRUD & Department filtering
5. `marks-service` (`8083`) — Marks CRUD & Kafka Consumer (`student-events`)

## Build All Modules
```bash
mvn clean test
```

## Startup Order
1. (Optional for Kafka events) `docker compose up -d`
2. `eureka-server` (`8761`)
3. `student-service` (`8081`), `course-service` (`8082`), `marks-service` (`8083`)
4. `api-gateway` (`8080`)
