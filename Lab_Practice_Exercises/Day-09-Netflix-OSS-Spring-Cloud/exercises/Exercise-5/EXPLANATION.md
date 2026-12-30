# Exercise 5: Verify All Registered Services Through the Eureka Dashboard

## Objective
Verify that `STUDENT-SERVICE`, `COURSE-SERVICE`, and `MARKS-SERVICE` are registered and healthy in Eureka.

## Architecture Diagram

```mermaid
flowchart TB
    E["Eureka Server (:8761)"]
    S["STUDENT-SERVICE (:8081)"] -->|Heartbeat every 30s| E
    C["COURSE-SERVICE (:8082)"] -->|Heartbeat every 30s| E
    M["MARKS-SERVICE (:8083)"] -->|Heartbeat every 30s| E
```

## Verification Steps
1. Open `http://localhost:8761` in a browser.
2. Confirm **Instances currently registered with Eureka** displays:
   | Application | AMIs | Availability Zones | Status |
   | :--- | :--- | :--- | :--- |
   | `COURSE-SERVICE` | n/a (1) | (1) | `UP (1) - localhost:COURSE-SERVICE:8082` |
   | `MARKS-SERVICE` | n/a (1) | (1) | `UP (1) - localhost:MARKS-SERVICE:8083` |
   | `STUDENT-SERVICE` | n/a (1) | (1) | `UP (1) - localhost:STUDENT-SERVICE:8081` |
3. Or run `.\verify-eureka.ps1` in PowerShell to inspect `/eureka/apps` JSON.
