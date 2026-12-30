# Monolithic Architecture — Student Management System

## 1. Layered Architecture inside a Single Deployment Unit

```mermaid
flowchart TB
    Client["Clients\n(Browser / React / Angular / Postman / curl)"]

    subgraph JAR["Single Executable JAR: student-management-monolith-1.0.0.jar (Port 8080)"]
        subgraph Web["Presentation Layer (Spring MVC / Embedded Tomcat)"]
            DC["DepartmentController\n/api/departments"]
            SC["StudentController\n/api/students"]
            CC["CourseController\n/api/courses"]
            MC["MarksController\n/api/marks"]
        end

        subgraph Svc["Business Logic Layer (@Service)"]
            DS["DepartmentService"]
            SS["StudentService"]
            CS["CourseService"]
            MS["MarksService"]
        end

        subgraph Repo["Data Access Layer (Spring Data JPA / Hibernate)"]
            DR["DepartmentRepository"]
            SR["StudentRepository"]
            CR["CourseRepository"]
            MR["MarksRepository"]
        end

        EX["GlobalExceptionHandler (@RestControllerAdvice)"]
    end

    DB[("Single Shared Database\nstudent_monolith_db\n(H2 / MySQL)\nTables: departments, students, courses, marks")]

    Client -->|"HTTP / JSON"| DC & SC & CC & MC
    DC --> DS
    SC --> SS
    CC --> CS
    MC --> MS

    SS -->|"In-Memory Call"| DS
    CS -->|"In-Memory Call"| DS
    MS -->|"In-Memory Call"| SS
    MS -->|"In-Memory Call"| CS

    DS --> DR
    SS --> SR
    CS --> CR
    MS --> MR

    DR & SR & CR & MR -->|"Single JDBC Connection Pool"| DB
    Web -.-> EX
```

---

## 2. Request Flow Sequence Diagram (`POST /api/marks`)

```mermaid
sequenceDiagram
    actor Client as Postman / Frontend
    participant MC as MarksController
    participant MS as MarksService
    participant SS as StudentService
    participant CS as CourseService
    participant MR as MarksRepository
    participant DB as Shared DB (student_monolith_db)

    Client->>MC: POST /api/marks {studentId:1, courseId:1, score:88.5, semester:"Sem-5"}
    MC->>MS: createMarks(marks)
    MS->>SS: getStudentById(1)
    SS->>DB: SELECT * FROM students WHERE student_id = 1
    DB-->>SS: Student(Aarav Sharma)
    SS-->>MS: Student
    MS->>CS: getCourseById(1)
    CS->>DB: SELECT * FROM courses WHERE course_id = 1
    DB-->>CS: Course(CS301)
    CS-->>MS: Course
    MS->>MS: calculateGrade(88.5) -> "A"
    MS->>MR: save(marks)
    MR->>DB: INSERT INTO marks (...)
    DB-->>MR: Saved row (mark_id = 6)
    MR-->>MS: Marks
    MS-->>MC: Marks
    MC-->>Client: 201 Created (JSON)
```

---

## 3. Shared Database Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    DEPARTMENTS ||--o{ STUDENTS : "has"
    DEPARTMENTS ||--o{ COURSES : "offers"
    STUDENTS ||--o{ MARKS : "receives"
    COURSES ||--o{ MARKS : "graded_in"

    DEPARTMENTS {
        bigint department_id PK
        varchar department_name UK
        varchar hod_name
        varchar building
    }
    STUDENTS {
        bigint student_id PK
        varchar student_name
        varchar department
        varchar email UK
        double marks
        bigint department_id FK
    }
    COURSES {
        bigint course_id PK
        varchar course_code UK
        varchar course_name
        int credits
        bigint department_id FK
    }
    MARKS {
        bigint mark_id PK
        bigint student_id FK
        bigint course_id FK
        double score
        varchar grade
        varchar semester
    }
```

---

## 4. Deployment Unit Diagram (Scaling Entire App Together)

```mermaid
flowchart LR
    LB["Load Balancer"] --> I1["Monolith Instance 1\nPort 8080\n(All 4 Modules)"]
    LB --> I2["Monolith Instance 2\nPort 8080\n(All 4 Modules)"]
    I1 --> DB[("Single Shared DB\nstudent_monolith_db")]
    I2 --> DB
```

To handle higher traffic on **Marks**, the entire application (including `Department`, `Student`, and `Course`) must be duplicated on each server instance.

---

## 5. ASCII Diagram Fallback (Terminal-Friendly)

```text
+-----------------------------------------------------------------------+
|                    Clients (Web UI / Postman / curl)                  |
+-----------------------------------+-----------------------------------+
                                    |  HTTP / REST (JSON)
                                    v
+-----------------------------------------------------------------------+
|   Single Deployment Unit: student-management-monolith.jar (:8080)     |
|                                                                       |
|  +---------------+  +---------------+  +-------------+  +-----------+ |
|  |  Department   |  |    Student    |  |   Course    |  |   Marks   | |
|  |  Controller   |  |  Controller   |  | Controller  |  | Controller| |
|  +-------+-------+  +-------+-------+  +------+------+  +-----+-----+ |
|          |                  |                 |               |       |
|  +-------v-------+  +-------v-------+  +------v------+  +-----v-----+ |
|  |  Department   |<-|    Student    |  |   Course    |  |   Marks   | |
|  |    Service    |<-+    Service    |<-+   Service   |<-+  Service  | |
|  +-------+-------+  +-------+-------+  +------+------+  +-----+-----+ |
|          |                  |                 |               |       |
|  +-------v-------+  +-------v-------+  +------v------+  +-----v-----+ |
|  | DepartmentRepo|  |  StudentRepo  |  | CourseRepo  |  | MarksRepo | |
|  +-------+-------+  +-------+-------+  +------+------+  +-----+-----+ |
+----------+------------------+-----------------+---------------+-------+
           |                  |                 |               |
           +------------------+--------+--------+---------------+
                                       |  Single JDBC Pool
                                       v
                +--------------------------------------------+
                |  Shared Relational DB: student_monolith_db |
                |  (departments, students, courses, marks)   |
                +--------------------------------------------+
```
