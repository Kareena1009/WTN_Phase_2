# Exercise 5: Direct Service Access vs API Gateway Access

## Architecture Comparison

```mermaid
flowchart LR
    subgraph Direct["Direct Service Access"]
        C1["Client"] --> S1["Student (:8081)"]
        C1 --> C2["Course (:8082)"]
        C1 --> M1["Marks (:8083)"]
    end

    subgraph Gateway["API Gateway Access"]
        C3["Client"] --> GW["API Gateway (:8080)"]
        GW -->|lb://STUDENT-SERVICE| S2["Student (:8081)"]
        GW -->|lb://COURSE-SERVICE| C4["Course (:8082)"]
        GW -->|lb://MARKS-SERVICE| M2["Marks (:8083)"]
    end
```

## Side-by-Side Comparison

| Criteria | Direct Service Access | API Gateway Access |
| :--- | :--- | :--- |
| **Client Configuration** | Client must know 3+ hosts/ports (`8081`, `8082`, `8083`) | Single entry point (`http://localhost:8080`) |
| **CORS Management** | Duplicated in every microservice | Configured once globally in Gateway |
| **Security & Auth** | Every service must validate tokens independently | Centralized JWT/OAuth2 validation at the edge |
| **Logging & Monitoring** | Scattered across services | Unified `GlobalFilter` request/response logging |
| **Load Balancing** | Caller must handle multiple instances | Gateway resolves `lb://SERVICE-NAME` via Eureka |
| **Network Latency** | 1 network hop | 2 network hops (minor extra hop through Gateway) |
| **Single Point of Failure** | Individual service failure only affects itself | Gateway must be scaled/replicated for high availability |
