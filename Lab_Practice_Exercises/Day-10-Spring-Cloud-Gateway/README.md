# Day 10: Spring Cloud Gateway

## 1. Day Number and Topic Name
**Day 10 — Spring Cloud Gateway**

## 2. Objective of the Day
Provide a single, unified edge entry point (`port 8080`) for all Student Management microservices using Spring Cloud Gateway, Eureka service discovery, and global cross-cutting filters.

## 3. Concepts Covered
- Reactive API Gateway (`spring-cloud-starter-gateway`)
- Path predicate routing (`/api/students/**`, `/api/courses/**`, `/api/marks/**`)
- `lb://` LoadBalancer URIs with Eureka
- Global CORS & `GlobalFilter` logging
- Discovery Locator (`spring.cloud.gateway.discovery.locator.enabled=true`)

## 4. Exercises Included
- **Exercise 1**: Create API Gateway application (`exercises/Exercise-1`)
- **Exercise 2**: Configure routing & filters (`exercises/Exercise-2`)
- **Exercise 3**: Send all requests through the Gateway (`exercises/Exercise-3`)
- **Exercise 4**: Test discovery-based routing (`exercises/Exercise-4`)
- **Exercise 5**: Compare direct access vs Gateway access (`exercises/Exercise-5`)

## 5. Problem Statements
- **Exercise 1–2**: Create an API Gateway on `8080` routing `/api/students/**`, `/api/courses/**`, and `/api/marks/**`.
- **Exercise 3–4**: Route all traffic via the Gateway and verify discovery-based routing.
- **Exercise 5**: Compare direct microservice access with API Gateway access.

## 6. Technologies and Dependencies Used
- Java 17, Spring Boot 3.3.5, Spring Cloud 2023.0.3
- Spring Cloud Gateway (WebFlux/Netty), Netflix Eureka Client

## 7. Explanation of the Solution
Gateway listens on `8080`, inspects incoming request paths, resolves logical service names (`STUDENT-SERVICE`, `COURSE-SERVICE`, `MARKS-SERVICE`) via Eureka, and forwards requests with global logging and CORS headers.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-2/src/main/resources/application.yml` — Route predicates, `lb://` URIs, CORS
- `exercises/Exercise-2/.../GatewayRoutingApplication.java` — `LoggingGlobalFilter`
- `exercises/Exercise-4/application-discovery-locator.yml` — Dynamic discovery locator config
- `exercises/Exercise-5/direct-vs-gateway.md` — Architecture comparison

## 9. Steps to Run the Application
Start Eureka (`8761`), Student/Course/Marks services, and `exercises/Exercise-2` (`mvn spring-boot:run`).

## 10. Expected Output
Requests to `http://localhost:8080/api/students`, `/api/courses`, and `/api/marks/student/1` succeed with `X-Gateway-Route` response header.

## 11. Sample API Requests and Responses
`GET http://localhost:8080/api/students` → `200 OK` (proxied to `STUDENT-SERVICE`).

## 12. Screenshots Section
Capture Postman response headers (`X-Gateway-Route`) and Gateway console logs.

## 13. What I Learned
- An API Gateway simplifies frontend integration by exposing one origin/port and centralizing CORS and logging.
