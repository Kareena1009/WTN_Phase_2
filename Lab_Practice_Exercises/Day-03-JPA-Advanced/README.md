# Day 03: Spring Data JPA Advanced Operations

## 1. Day Number and Topic Name
**Day 03 — Spring Data JPA Advanced Operations**

## 2. Objective of the Day
Master advanced Spring Data JPA capabilities including pagination, multi-field sorting, relational entity mappings (One-to-One, One-to-Many, Many-to-Many), and custom JPQL queries with DTO projections and `@Modifying` updates.

## 3. Concepts Covered
- `Pageable`, `PageRequest`, `Page<T>`, and `Sort`
- Entity Relationships: `@OneToOne`, `@OneToMany`, `@ManyToOne`, `@ManyToMany`, `@JoinColumn`, `@JoinTable`
- Preventing bidirectional JSON infinite recursion (`@JsonManagedReference`, `@JsonBackReference`, `@JsonIgnore`)
- Custom `@Query` JPQL queries, `@Param` binding, constructor DTO projections, `@Modifying` + `@Transactional`, and native SQL queries

## 4. Exercises Included
- **Exercise 1**: Pagination and Sorting (`exercises/Exercise-1`)
- **Exercise 2**: Entity Relationships (`exercises/Exercise-2`)
- **Exercise 3**: Custom JPQL Queries (`exercises/Exercise-3`)

## 5. Problem Statements
- **Exercise 1**: Implement page-by-page student retrieval, sorting by name, sorting by marks, and retrieving students by department with pagination/sorting.
- **Exercise 2**: Model and persist `Student ↔ Address` (One-to-One), `Department ↔ Students` (One-to-Many), and `Students ↔ Courses` (Many-to-Many).
- **Exercise 3**: Implement custom JPQL queries for range filtering, keyword search, department statistics DTO projection, and bulk marks updates.

## 6. Technologies and Dependencies Used
- Java 17
- Spring Boot 3.3.5 (`spring-boot-starter-web`, `spring-boot-starter-data-jpa`)
- H2 In-Memory Database (default runnable mode) & MySQL Connector/J
- Maven 3.10+

## 7. Explanation of the Solution
- **Exercise 1** exposes `Pageable` endpoints returning `Page<Student>` metadata (`content`, `totalElements`, `totalPages`, `number`, `size`).
- **Exercise 2** models a normalized university schema across `addresses`, `departments`, `students`, `courses`, and `student_courses` with cascade persistence and Jackson reference annotations.
- **Exercise 3** demonstrates JPQL operating on entity class/field names rather than raw table/column names, plus `new ...Dto(...)` constructor projections and `@Modifying` bulk updates.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/` — Pagination & sorting Spring Boot project
- `exercises/Exercise-2/src/main/java/com/wtn/day03/relationships/entity/Student.java` — Central entity with One-to-One, Many-to-One, and Many-to-Many mappings
- `exercises/Exercise-2/relationships_schema.sql` — MySQL DDL for relational tables
- `exercises/Exercise-3/src/main/java/com/wtn/day03/jpql/repository/StudentRepository.java` — Custom JPQL and native SQL queries
- `exercises/Exercise-3/src/main/java/com/wtn/day03/jpql/dto/DepartmentStatsDto.java` — Aggregation projection DTO

## 9. Steps to Run Each Application
```bash
cd exercises/Exercise-2   # or Exercise-1 / Exercise-3
mvn spring-boot:run
```
To run against MySQL instead of H2:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

## 10. Expected Output
Spring Boot starts on port `8080`, seeds sample student/department/course records on startup, and serves JSON responses for paginated queries, nested relationship graphs, and JPQL aggregations.

## 11. Sample API Requests and Responses
- `GET http://localhost:8080/api/relationships/students` → Returns students with embedded `address` and `courses`.
- `GET http://localhost:8080/api/jpql/students/stats` → Returns `[{ "department": "Data Science", "studentCount": 1, "averageMarks": 95.5 }, ...]`.
- `PUT http://localhost:8080/api/jpql/students/bonus?department=Mechanical&bonus=5` → Updates Mechanical students' marks and returns update count.

## 12. Screenshots Section
Capture and store in `screenshots/` (optional when submitting):
- Console SQL output showing Hibernate JOINs and `LIMIT/OFFSET` queries
- Postman response for `GET /api/relationships/students` and `GET /api/jpql/students/stats`

## 13. What I Learned
- How `Pageable` translates directly into SQL `LIMIT` and `OFFSET` clauses along with a `COUNT(*)` query.
- How owning vs inverse sides work in JPA relationships and how to prevent infinite JSON loops.
- How JPQL constructor expressions avoid fetching unnecessary columns for aggregate analytics.
