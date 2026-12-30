# Exercise 2: Custom Repository Query Methods

## Implementation Explanation

Building on Exercise 1, this project adds **derived query methods** to `StudentRepository`:

- `List<Student> findByDepartment(String department)` → `WHERE department = ?`
- `List<Student> findByStudentName(String studentName)` → `WHERE student_name = ?`
- `List<Student> findByMarksGreaterThan(Double marks)` → `WHERE marks > ?`

Spring Data JPA parses the method names at application startup and automatically generates the corresponding parameterized SQL queries. Because `spring.jpa.show-sql=true` is enabled, you can see the exact Hibernate SQL logged in the console.

## Sample Input and Output

### 1. Filter by Department
`GET http://localhost:8080/students/department/Computer%20Science`
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "Computer Science",
    "email": "aarav.sharma@college.edu",
    "marks": 88.5
  },
  {
    "studentId": 6,
    "studentName": "Vikram Joshi",
    "department": "Computer Science",
    "email": "vikram.joshi@college.edu",
    "marks": 84.0
  }
]
```

### 2. Find by Exact Name
`GET http://localhost:8080/students/name/Priya%20Nair`
```json
[
  {
    "studentId": 2,
    "studentName": "Priya Nair",
    "department": "Electronics",
    "email": "priya.nair@college.edu",
    "marks": 92.0
  }
]
```

### 3. Find Students with Marks Greater Than 90
`GET http://localhost:8080/students/marks/greater-than/90`
```json
[
  {
    "studentId": 2,
    "studentName": "Priya Nair",
    "department": "Electronics",
    "email": "priya.nair@college.edu",
    "marks": 92.0
  },
  {
    "studentId": 4,
    "studentName": "Ananya Iyer",
    "department": "Data Science",
    "email": "ananya.iyer@college.edu",
    "marks": 95.5
  },
  {
    "studentId": 7,
    "studentName": "Sneha Patil",
    "department": "Electronics",
    "email": "sneha.patil@college.edu",
    "marks": 90.5
  }
]
```

## Exact Instructions to Execute

### With MySQL
1. Run `studentdb_schema_and_data.sql` in MySQL.
2. Update `spring.datasource.password` or set `MYSQL_PASSWORD`.
3. Execute `mvn spring-boot:run`.

### Without MySQL (H2 Profile)
```bash
cd Day-02-Spring-Data-JPA/exercises/Exercise-2
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```
