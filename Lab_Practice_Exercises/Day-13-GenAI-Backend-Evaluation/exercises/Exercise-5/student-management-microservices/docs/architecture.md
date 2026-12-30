# Student Management Microservices — System Architecture

```mermaid
flowchart TB
    Frontend["React (:5173) / Angular (:4200) / Postman"] --> GW["API Gateway (:8080)"]
    GW --> Eureka["Eureka Discovery Server (:8761)"]
    GW -->|/api/students/**| SS["Student Service (:8081)"]
    GW -->|/api/courses/**| CS["Course Service (:8082)"]
    GW -->|/api/marks/**| MS["Marks Service (:8083)"]

    SS -->|OpenFeign + Resilience4J| CS
    SS -->|Publish student-events| Kafka["Apache Kafka (:9092)"]
    Kafka -->|Consume student-events| MS

    SS --> SDB[("student_service_db")]
    CS --> CDB[("course_service_db")]
    MS --> MDB[("marks_service_db")]
```
