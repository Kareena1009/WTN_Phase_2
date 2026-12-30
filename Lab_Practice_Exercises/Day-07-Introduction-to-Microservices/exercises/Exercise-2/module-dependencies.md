# Module Dependency Analysis — Student Management Monolith

## 1. Dependency Matrix

| Source Module | Depends On | Coupling Type | Exact Reference in Code (`Exercise-1`) | Database Coupling |
| --- | --- | --- | --- | --- |
| **Department** | *(None)* | Independent (Core Master) | No outgoing module imports | Referenced by `students`, `courses` |
| **Student** | **Department** | Direct service + JPA entity | `StudentService` injects `DepartmentService`; `Student` has `@ManyToOne Department departmentRef` | FK `fk_students_department` (`students.department_id -> departments.department_id`) |
| **Course** | **Department** | Direct service + JPA entity | `CourseService` injects `DepartmentService`; `Course` has `@ManyToOne Department department` | FK `fk_courses_department` (`courses.department_id -> departments.department_id`) |
| **Marks** | **Student** | Direct service + JPA entity | `MarksService` injects `StudentService`; `Marks` has `@ManyToOne Student student` | FK `fk_marks_student` (`marks.student_id -> students.student_id`) |
| **Marks** | **Course** | Direct service + JPA entity | `MarksService` injects `CourseService`; `Marks` has `@ManyToOne Course course` | FK `fk_marks_course` (`marks.course_id -> courses.course_id`) |
| **All Modules** | **Shared Exception Package** | Cross-cutting utility | `ResourceNotFoundException` imported by all 4 services | None |

---

## 2. Mermaid Dependency Graph

```mermaid
flowchart TD
    subgraph Shared["Cross-Cutting Layer"]
        EX["com.wtn.monolith.exception\n(GlobalExceptionHandler, ResourceNotFoundException)"]
    end

    DEPT["Department Module\n(departments table)"]
    STU["Student Module\n(students table)"]
    CRS["Course Module\n(courses table)"]
    MRK["Marks Module\n(marks table)"]

    MRK -->|"Service call + @ManyToOne FK"| STU
    MRK -->|"Service call + @ManyToOne FK"| CRS
    STU -->|"Service call + @ManyToOne FK"| DEPT
    CRS -->|"Service call + @ManyToOne FK"| DEPT

    STU -.-> EX
    CRS -.-> EX
    MRK -.-> EX
    DEPT -.-> EX
```

---

## 3. Incoming vs Outgoing Coupling Metrics

| Module | Outgoing Dependencies ($C_e$) | Incoming Dependencies ($C_a$) | Instability $I = C_e / (C_a + C_e)$ | Extraction Priority |
| --- | :---: | :---: | :---: | --- |
| **Department** | 0 | 2 (`Student`, `Course`) | `0.00` (Stable Core) | Embed into Student/Course or extract last |
| **Student** | 1 (`Department`) | 1 (`Marks`) | `0.50` | **Phase 1** (Day 08: port `8081`) |
| **Course** | 1 (`Department`) | 1 (`Marks`) | `0.50` | **Phase 1** (Day 08: port `8082`) |
| **Marks** | 2 (`Student`, `Course`) | 0 | `1.00` (Consumer/Aggregator) | **Phase 2** (Day 08: port `8083`) |

---

## 4. Tight-Coupling Pain Points

1. **Shared JPA Entity Graphs (`@ManyToOne`)**:
   - Loading a `Marks` record eagerly joins `students`, `courses`, and transitively `departments`.
   - Changes to the `Department` schema immediately break serialization and queries in `Student`, `Course`, and `Marks`.
2. **In-Process Service Calls**:
   - `MarksService` directly calls `studentService.getStudentById(...)` and `courseService.getCourseById(...)`.
   - None of these modules can be compiled, deployed, or scaled independently.
3. **Database-Level Foreign Key Locks**:
   - Deleting a department or student fails with FK constraint violations across unrelated module tables.
   - All modules share one connection pool and one database transaction boundary.
4. **Shared Deployment Risk**:
   - A small validation bug in `MarksController` requires rebuilding, retesting, and redeploying the entire Student Management System.
5. **Uneven Scaling Inefficiency**:
   - During exam results week, `Marks` reads/writes spike 20x, yet we are forced to scale `Student`, `Course`, and `Department` identically inside the same JVM.

---

## 5. Refactoring Candidates (Preparing for Day 08)

| Monolith Pattern | Microservices Replacement | Target Service |
| --- | --- | --- |
| `@ManyToOne Department departmentRef` | Store `String department` value directly in `students` | `student-service` (`8081`) |
| `@ManyToOne Department department` | Store `String department` / `Long departmentId` scalar field | `course-service` (`8082`) |
| `@ManyToOne Student student` & `@ManyToOne Course course` | Replace JPA object refs with scalar `Long studentId`, `Long courseId` | `marks-service` (`8083`) |
| Direct Java injection (`StudentService`, `CourseService`) | REST API calls via **OpenFeign + Spring Cloud LoadBalancer** (Day 09) | `student-service` -> `COURSE-SERVICE`, `MARKS-SERVICE` |
| Shared `student_monolith_db` | Separate databases: `student_service_db`, `course_service_db`, `marks_service_db` | Database-per-service (Day 08 Ex 3) |
| Shared `GlobalExceptionHandler` | Each microservice owns its own exception handler & error contract | All 3 services |
