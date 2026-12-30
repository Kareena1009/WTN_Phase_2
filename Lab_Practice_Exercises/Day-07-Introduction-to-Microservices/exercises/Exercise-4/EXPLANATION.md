# Exercise 4 — Monolithic vs Microservices Architectures

## Overview

This exercise provides a detailed comparison between monolithic and microservices architectures, grounded directly in our Student Management System transformation across Days 07–10.

See [monolith-vs-microservices.md](./monolith-vs-microservices.md) for:
- Complete side-by-side comparison table (scalability, deployment, fault isolation, data management, latency, complexity, team structure, technology flexibility, testing, security)
- Decision guide: when to choose a monolith vs microservices
- Mermaid architectural comparison diagrams
- Step-by-step migration roadmap from Day 07 to Day 10

## Key Takeaway

> Start with a well-modularized monolith when the domain is small, the team is compact, and deployment simplicity matters. Migrate to microservices when independent scaling, fault isolation, frequent team-level deployments, or polyglot persistence justify the extra distributed-systems complexity.
