# Exercise 1: Create an API Gateway Application

## Objective
Create a reactive Spring Cloud Gateway application on port `8080` registered with Eureka (`http://localhost:8761/eureka/`).

## Note
Spring Cloud Gateway runs on **Spring WebFlux (Netty)**, so `spring-boot-starter-web` must NOT be included in `pom.xml`.

## Instructions to Execute
```bash
mvn spring-boot:run
```
