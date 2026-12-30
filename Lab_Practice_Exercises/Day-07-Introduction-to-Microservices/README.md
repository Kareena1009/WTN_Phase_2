# Day 07 — Introduction to Microservices

## 1. Day & Topic
- **Day**: 07
- **Topic**: Introduction to Microservices (Monolithic Baseline, Module Dependency Analysis, Architecture Modeling, and Monolith vs. Microservices Comparison)

## 2. Objective
Build a working monolithic Student Management System in Spring Boot containing four tightly integrated modules (`Student`, `Course`, `Marks`, `Department`), analyze its internal dependencies and architectural constraints, visualize the monolith architecture, and compare it against microservices to motivate the migration in Days 08–10.

## 3. Concepts Covered
- Monolithic architecture vs. microservices architecture
- Layered architecture (Controller → Service → Repository → Shared Database)
- Afferent ($C_a$) and efferent ($C_e$) coupling, instability metrics
- Single shared database & foreign-key coupling
- Vertical vs. horizontal scaling and fault isolation
- Incremental decomposition roadmap (Strangler Fig / domain splitting)

## 4. Exercises List
| Exercise | Title | Folder |
| --- | --- | --- |
| Exercise 1 | Monolithic Student Management Application (4 modules) | [Exercise-1](./exercises/Exercise-1) |
| Exercise 2 | Identify Dependencies Between Modules | [Exercise-2](./exercises/Exercise-2) |
| Exercise 3 | Draw the Architecture of a Monolithic Application | [Exercise-3](./exercises/Exercise-3) |
| Exercise 4 | Monolithic vs. Microservices Comparison | [Exercise-4](./exercises/Exercise-4) |

## 5. Problem Statements
1. **Exercise 1**: Develop a monolithic Student Management application in Spring Boot containing `Student`, `Course`, `Marks`, and `Department` modules sharing a single database.
2. **Exercise 2**: Identify compile-time, runtime, and database dependencies between all four modules, documenting coupling pain points and refactoring candidates.
3. **Exercise 3**: Draw the architecture of the monolithic application showing layers, request flow, shared database schema, and deployment unit.
4. **Exercise 4**: Explain the differences between monolithic and microservices architectures with a structured comparison and migration roadmap.

## 6. Technologies & Dependencies
- **Java**: 17
- **Spring Boot**: 3.3.5
- **Spring Data JPA** (`spring-boot-starter-data-jpa`)
- **Spring Web** (`spring-boot-starter-web`)
- **Bean Validation** (`spring-boot-starter-validation`)
- **H2 Database** (`com.h2database:h2`) — default zero-setup in-memory DB (`MODE=MySQL`)
- **MySQL Connector/J** (`com.mysql:mysql-connector-j`) — ready via `mysql` profile
- **Build Tool**: Apache Maven
- **Documentation**: Mermaid diagrams & Markdown

## 7. Solution Explanation
- **Exercise 1** implements a single runnable Spring Boot project (`student-management-monolith`, port `8080`) with four packages (`department`, `student`, `course`, `marks`) and a shared `exception` package. It deliberately preserves realistic monolith coupling (`StudentService` → `DepartmentService`, `CourseService` → `DepartmentService`, `MarksService` → `StudentService` & `CourseService`) and database foreign keys so that the pain points are concrete.
- **Exercise 2** analyzes those exact imports and foreign keys using a dependency matrix, Mermaid graph, coupling metrics, and extraction plan.
- **Exercise 3** visualizes the monolith via four Mermaid diagrams (layered architecture, `POST /api/marks` sequence flow, ER diagram, deployment scaling view) plus a terminal-friendly ASCII fallback.
- **Exercise 4** provides a 12-dimension side-by-side comparison table, visual architecture comparison, decision criteria, and the Days 07→10 migration roadmap.

## 8. Important Files
- [pom.xml](./exercises/Exercise-1/pom.xml) — Maven configuration
- [StudentMonolithApplication.java](./exercises/Exercise-1/src/main/java/com/wtn/monolith/StudentMonolithApplication.java) — Spring Boot entry point
- [application.properties](./exercises/Exercise-1/src/main/resources/application.properties) — Default H2 config + MySQL notes
- [application-mysql.properties](./exercises/Exercise-1/src/main/resources/application-mysql.properties) — MySQL profile config
- [schema.sql](./exercises/Exercise-1/src/main/resources/schema.sql) & [data.sql](./exercises/Exercise-1/src/main/resources/data.sql) — H2 schema and realistic seed data
- [mysql-schema.sql](./exercises/Exercise-1/sql/mysql-schema.sql) & [mysql-data.sql](./exercises/Exercise-1/sql/mysql-data.sql) — Standalone MySQL scripts
- [module-dependencies.md](./exercises/Exercise-2/module-dependencies.md) — Dependency matrix & graph
- [monolith-architecture.md](./exercises/Exercise-3/monolith-architecture.md) — Architecture diagrams
- [monolith-vs-microservices.md](./exercises/Exercise-4/monolith-vs-microservices.md) — Comparison & roadmap

## 9. Steps to Run
```bash
# Run the monolithic app with default H2 in-memory DB
cd Day-07-Introduction-to-Microservices/exercises/Exercise-1
mvn spring-boot:run
```
Optional MySQL mode:
```bash
# Execute exercises/Exercise-1/sql/mysql-schema.sql and mysql-data.sql first
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```
- Base URL: `http://localhost:8080`
- H2 Console: `http://localhost:8080/h2-console`

## 10. Expected Output
- Server starts cleanly on Tomcat port `8080`.
- Tables `departments`, `students`, `courses`, and `marks` are created and pre-populated with 5 realistic records each (Aarav Sharma, Priya Nair, Rohan Verma, Ananya Iyer, Karthik Reddy).
- All CRUD endpoints respond under `/api/departments`, `/api/students`, `/api/courses`, and `/api/marks`.

## 11. Sample API Requests & Responses

### `GET http://localhost:8080/api/students`
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "Computer Science",
    "email": "aarav.sharma@college.edu",
    "marks": 88.5,
    "departmentRef": {
      "departmentId": 1,
      "departmentName": "Computer Science",
      "hodName": "Dr. Rajesh Kumar",
      "building": "Block A"
    }
  },
  {
    "studentId": 2,
    "studentName": "Priya Nair",
    "department": "Electronics",
    "email": "priya.nair@college.edu",
    "marks": 92.0,
    "departmentRef": {
      "departmentId": 2,
      "departmentName": "Electronics",
      "hodName": "Dr. Meena Sundaram",
      "building": "Block B"
    }
  }
]
```

### `POST http://localhost:8080/api/marks`
Request:
```json
{
  "student": { "studentId": 1 },
  "course": { "courseId": 1 },
  "score": 93.0,
  "semester": "Sem-6"
}
```
Response (`201 Created`):
```json
{
  "markId": 6,
  "student": { "studentId": 1, "studentName": "Aarav Sharma", "...": "..." },
  "course": { "courseId": 1, "courseCode": "CS301", "...": "..." },
  "score": 93.0,
  "grade": "A+",
  "semester": "Sem-6"
}
```

## 12. Screenshots
> Add screenshots here after running locally:
> - `screenshots/monolith-startup.png` — Console log showing Tomcat started on port `8080`
> - `screenshots/h2-console-tables.png` — Shared database tables in H2 console
> - `screenshots/postman-students-get.png` — `GET /api/students` response in Postman

## 13. What I Learned
- How a modular monolith organizes multiple domains cleanly yet still creates tight runtime and database coupling.
- How to measure afferent/efferent coupling and trace foreign-key constraints before decomposing into microservices.
- How to model layered architecture, sequence flows, and database ER diagrams using Mermaid.
- The exact trade-offs between monolithic simplicity and microservices scalability/fault isolation.
