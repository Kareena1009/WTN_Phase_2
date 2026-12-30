# Day 09: Netflix OSS and Spring Cloud

## 1. Day Number and Topic Name
**Day 09 — Netflix OSS and Spring Cloud**

## 2. Objective of the Day
Eliminate hardcoded service URLs by introducing a Eureka Discovery Server, registering all microservices as Eureka clients, and implementing load-balanced service-to-service communication with OpenFeign and Spring Cloud LoadBalancer.

## 3. Concepts Covered
- Service Discovery & Registry (`@EnableEurekaServer`)
- Client Registration & Heartbeats (`spring-cloud-starter-netflix-eureka-client`)
- Eureka Dashboard verification
- Declarative REST Clients (`@EnableFeignClients`, `@FeignClient`)
- Client-side Load Balancing (`spring-cloud-starter-loadbalancer`)

## 4. Exercises Included
- **Exercise 1**: Create Eureka Discovery Server (`exercises/Exercise-1`)
- **Exercise 2**: Register Student Service with Eureka (`exercises/Exercise-2`)
- **Exercise 3**: Register Course Service with Eureka (`exercises/Exercise-3`)
- **Exercise 4**: Register Marks Service with Eureka (`exercises/Exercise-4`)
- **Exercise 5**: Verify services in Eureka Dashboard (`exercises/Exercise-5`)
- **Exercise 6**: Service-to-service communication via OpenFeign & LoadBalancer (`exercises/Exercise-6`)

## 5. Problem Statements
- **Exercise 1–4**: Build Eureka Server (`8761`) and register `STUDENT-SERVICE` (`8081`), `COURSE-SERVICE` (`8082`), and `MARKS-SERVICE` (`8083`).
- **Exercise 5**: Verify all registered services on the Eureka dashboard.
- **Exercise 6**: Implement service-to-service calls using Spring Cloud LoadBalancer and OpenFeign.

## 6. Technologies and Dependencies Used
- Java 17, Spring Boot 3.3.5, Spring Cloud 2023.0.3
- Netflix Eureka Server & Client, OpenFeign, Spring Cloud LoadBalancer

## 7. Explanation of the Solution
Eureka maintains a live registry of service instances. OpenFeign interfaces (`CourseFeignClient`, `MarksFeignClient`) reference logical service names (`COURSE-SERVICE`, `MARKS-SERVICE`), and Spring Cloud LoadBalancer resolves them to healthy instances in round-robin order.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/.../EurekaServerApplication.java` — Eureka Server
- `exercises/Exercise-2..4/` — Registered microservices
- `exercises/Exercise-5/verify-eureka.ps1` — PowerShell registry check
- `exercises/Exercise-6/.../client/CourseFeignClient.java` — Declarative Feign client

## 9. Steps to Run the Application
Start Exercise-1 first (`8761`), then Exercises 3, 4, and 6 (`mvn spring-boot:run`).

## 10. Expected Output
All three services show `UP` at `http://localhost:8761`, and `GET http://localhost:8081/api/students/1/details` aggregates Student + Course + Marks data.

## 11. Sample API Requests and Responses
`GET http://localhost:8081/api/students/1/details` → Returns combined JSON with `course` and `marks` sub-objects.

## 12. Screenshots Section
Capture Eureka Dashboard showing 3 registered services and Postman output of `/api/students/1/details`.

## 13. What I Learned
- Logical service names decouple callers from physical IP addresses and ports.
- OpenFeign removes `RestTemplate` boilerplate while integrating seamlessly with LoadBalancer.
