# Monolithic vs Microservices Architecture

## 1. Side-by-Side Comparison

| Dimension | Monolithic Architecture | Microservices Architecture |
| --- | --- | --- |
| **Definition** | Single unified codebase and deployment artifact containing all modules | Suite of small, independently deployable services organized by business capability |
| **Scalability** | Vertical or whole-app horizontal scaling (must clone all modules) | Fine-grained horizontal scaling per service (e.g., scale only `MARKS-SERVICE`) |
| **Deployment** | Single JAR/WAR; any tiny change requires full rebuild and redeploy | Independent CI/CD pipelines per service; zero-downtime rolling updates per domain |
| **Fault Isolation** | Low — an OutOfMemoryError or crash in one module brings down the entire app | High — failure in `MARKS-SERVICE` does not crash `STUDENT-SERVICE` or `COURSE-SERVICE` |
| **Data Management** | Single shared relational database; strong ACID transactions & SQL JOINs | Database-per-service; loose coupling; eventual consistency / Saga patterns |
| **Communication & Latency** | Ultra-fast in-process method calls (nanoseconds/microseconds) | Network calls over HTTP/REST or messaging (milliseconds); requires timeouts & retries |
| **Operational Complexity** | Low — one process, one log stream, one DB, simple debugging | High — requires service discovery (Eureka), API Gateway, LoadBalancer, distributed tracing |
| **Technology Stack** | Single language/framework (e.g., Java 17 + Spring Boot) | Polyglot — each service can pick the best language, runtime, or DB |
| **Team Structure** | Works best for small, co-located teams | Ideal for multiple autonomous cross-functional teams ("two-pizza teams") |
| **Testing** | Simple end-to-end tests in one JVM process | Needs unit tests + contract tests + integration tests across services |
| **Initial Development Speed** | Very fast for prototypes and MVPs | Slower upfront due to infrastructure boilerplate |
| **Example in This Repo** | `Day-07`: `student-management-monolith` (`:8080`) | `Day-08`–`Day-10`: `student-service` (`:8081`), `course-service` (`:8082`), `marks-service` (`:8083`), Eureka (`:8761`), Gateway (`:8080`) |

---

## 2. Visual Comparison (Mermaid)

```mermaid
flowchart LR
    subgraph Mono["Monolith (Day 07)"]
        direction TB
        C1["Clients"] --> M["Single App (:8080)\nStudent | Course | Marks | Dept"]
        M --> MDB[("Single Shared DB\nstudent_monolith_db")]
    end

    subgraph Micro["Microservices (Days 08 - 10)"]
        direction TB
        C2["Clients"] --> GW["API Gateway (:8080)"]
        GW --> S1["Student Service (:8081)"]
        GW --> S2["Course Service (:8082)"]
        GW --> S3["Marks Service (:8083)"]
        S1 --> DB1[("student_service_db")]
        S2 --> DB2[("course_service_db")]
        S3 --> DB3[("marks_service_db")]
        S1 & S2 & S3 -.->|"Register / Discover"| EU["Eureka Server (:8761)"]
    end
```

---

## 3. When to Choose Each Architecture

### Choose a **Monolith** When:
- You are building an MVP, proof-of-concept, or small-to-medium internal tool.
- The team is small (1–8 developers) and everyone understands the full codebase.
- Strong ACID transactions across tables are mandatory and domain boundaries are still evolving.
- You want minimal DevOps overhead and simple local debugging.

### Choose **Microservices** When:
- Different business capabilities have vastly different traffic/scaling profiles (e.g., exam results vs course catalog).
- Multiple independent teams need to ship features frequently without stepping on each other.
- Fault isolation is business-critical (one failing feature must not cause a total outage).
- Services benefit from different databases, frameworks, or release cadences.

---

## 4. Student Management System Migration Roadmap (Days 07 → 10)

```mermaid
flowchart LR
    D7["Day 07\nModular Monolith\n(:8080 + 1 Shared DB)"] -->|"Decompose into 3 apps\n+ Database-per-Service"| D8["Day 08\nIndependent Microservices\n(:8081, :8082, :8083)"]
    D8 -->|"Add Eureka Discovery\n+ OpenFeign + LoadBalancer"| D9["Day 09\nNetflix OSS & Spring Cloud\n(Eureka :8761 + Inter-Service Calls)"]
    D9 -->|"Add Single Entry Point\n+ Routing + CORS + Logging"| D10["Day 10\nSpring Cloud Gateway\n(:8080 Unified Entry)"]
```

| Stage | Day | Architecture Milestone | Key Benefits Unlocked |
| --- | --- | --- | --- |
| **1. Baseline** | Day 07 | Single Spring Boot app (`student-management-monolith`) with 4 modules | Fast initial build; clear dependency map |
| **2. Split** | Day 08 | Separate Student (`8081`), Course (`8082`), Marks (`8083`) apps & DBs | Independent deployment & isolated data ownership |
| **3. Connect** | Day 09 | Eureka Server (`8761`), client-side LoadBalancer, OpenFeign clients | Dynamic service lookup & resilient inter-service calls |
| **4. Expose** | Day 10 | Spring Cloud Gateway (`8080`) with routing, filters, CORS, logging | Single client endpoint, centralized cross-cutting concerns |
