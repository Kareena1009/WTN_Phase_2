# Exercise 3: Register Course Service with Eureka

## Objective
Register `COURSE-SERVICE` (port `8082`) with Eureka Discovery Server.

## Instructions to Execute
```bash
mvn spring-boot:run
```
(Optionally run a second instance on port `8085` with `-Dserver.port=8085` to observe LoadBalancer round-robin behavior in Exercise 6.)
