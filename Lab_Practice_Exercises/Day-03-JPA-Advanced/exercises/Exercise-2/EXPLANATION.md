# Exercise 2: Entity Relationships in Spring Data JPA

## Objective
Implement all three core JPA entity relationship mappings in a runnable Spring Boot application:
1. **One-to-One**: `Student` ↔ `Address` (`@OneToOne`, `@JoinColumn(name = "address_id")`)
2. **One-to-Many / Many-to-One**: `Department` ↔ `Student` (`@OneToMany(mappedBy = "department")` and `@ManyToOne`)
3. **Many-to-Many**: `Student` ↔ `Course` (`@ManyToMany` with `@JoinTable(name = "student_courses")`)

## ER Diagram

```mermaid
erDiagram
    DEPARTMENT ||--o{ STUDENT : "has many"
    STUDENT ||--|| ADDRESS : "has one"
    STUDENT }o--o{ COURSE : "enrolls in"

    DEPARTMENT {
        BIGINT department_id PK
        VARCHAR department_name
        VARCHAR head_of_department
    }
    ADDRESS {
        BIGINT address_id PK
        VARCHAR street
        VARCHAR city
        VARCHAR state
        VARCHAR pincode
    }
    STUDENT {
        BIGINT student_id PK
        VARCHAR student_name
        VARCHAR email
        DOUBLE marks
        BIGINT address_id FK
        BIGINT department_id FK
    }
    COURSE {
        BIGINT course_id PK
        VARCHAR course_code
        VARCHAR course_name
        INT credits
    }
```

## Avoiding Infinite JSON Recursion
Bidirectional relationships (`Student -> Address -> Student` and `Department -> Students -> Department`) cause `StackOverflowError` during Jackson serialization if left unmanaged.
We resolved this cleanly using `@JsonManagedReference` on the parent/owning side and `@JsonBackReference` on the inverse side, plus `@JsonIgnore` on `Course.students`.

## Instructions to Execute
1. Run with H2 in-memory DB (zero setup):
   ```bash
   mvn spring-boot:run
   ```
2. Or run with MySQL (after updating `application-mysql.properties`):
   ```bash
   mvn spring-boot:run -Dspring-boot.run.profiles=mysql
   ```

## Sample Input & Output

### 1. Fetch all students (includes One-to-One Address & Many-to-Many Courses)
```bash
curl http://localhost:8080/api/relationships/students
```
**Sample Output (truncated):**
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "email": "aarav.sharma@college.edu",
    "marks": 88.5,
    "address": {
      "addressId": 1,
      "street": "12 MG Road",
      "city": "Bengaluru",
      "state": "Karnataka",
      "pincode": "560001"
    },
    "courses": [
      { "courseId": 1, "courseCode": "CS301", "courseName": "Spring Boot & Microservices", "credits": 4 },
      { "courseId": 2, "courseCode": "CS302", "courseName": "Modern React & TypeScript", "credits": 3 }
    ]
  }
]
```

### 2. Fetch all departments (includes One-to-Many Students)
```bash
curl http://localhost:8080/api/relationships/departments
```

### 3. Enroll a student in a course (Many-to-Many)
```bash
curl -X POST http://localhost:8080/api/relationships/students/2/enroll/3
```
