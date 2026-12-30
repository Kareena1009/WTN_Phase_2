# Exercise 1: Spring Boot Student Management REST API

## Implementation Explanation

This exercise implements a standalone Spring Boot 3.3.5 REST API for managing student records using a clean layered architecture:

1. **Model (`Student.java`)**: Plain Java object (POJO) with `studentId` (`Long`), `studentName` (`String`), `department` (`String`), `email` (`String`), and `marks` (`Double`). Includes a no-argument constructor so Jackson can deserialize incoming JSON payloads.
2. **Service (`StudentService.java`)**: Annotated with `@Service`. Uses a thread-safe `ConcurrentHashMap<Long, Student>` and an `AtomicLong` sequence generator to store records in memory so the app starts immediately without requiring a database server. Five realistic students are preloaded in the constructor.
3. **Controller (`StudentController.java`)**: Annotated with `@RestController` and `@RequestMapping("/students")`. Exposes the five standard REST CRUD operations and returns semantically accurate HTTP status codes via `ResponseEntity`:
   - `GET /students` → `200 OK`
   - `GET /students/{id}` → `200 OK` or `404 Not Found`
   - `POST /students` → `201 Created` (with `Location` header pointing to `/students/{newId}`)
   - `PUT /students/{id}` → `200 OK` or `404 Not Found`
   - `DELETE /students/{id}` → `204 No Content` or `404 Not Found`
4. **Main Class (`StudentRestApplication.java`)**: Bootstraps Spring Boot and starts embedded Tomcat on port `8080`.

## Sample Input and Output

### Create Student (`POST /students`)
**Input (JSON Body):**
```json
{
  "studentName": "Meera Krishnan",
  "department": "Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 89.5
}
```

**Output (`201 Created`):**
```json
{
  "studentId": 6,
  "studentName": "Meera Krishnan",
  "department": "Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 89.5
}
```

### Get All Students (`GET /students`)
**Output (`200 OK`):**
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
    "studentId": 2,
    "studentName": "Priya Nair",
    "department": "Electronics",
    "email": "priya.nair@college.edu",
    "marks": 92.0
  },
  {
    "studentId": 3,
    "studentName": "Rohan Verma",
    "department": "Information Technology",
    "email": "rohan.verma@college.edu",
    "marks": 76.0
  },
  {
    "studentId": 4,
    "studentName": "Ananya Iyer",
    "department": "Data Science",
    "email": "ananya.iyer@college.edu",
    "marks": 95.5
  },
  {
    "studentId": 5,
    "studentName": "Karthik Reddy",
    "department": "Mechanical",
    "email": "karthik.reddy@college.edu",
    "marks": 64.0
  }
]
```

## Exact Instructions to Execute

1. Open a terminal in `Day-01-Spring-REST/exercises/Exercise-1`.
2. Ensure Java 17 and Maven are installed:
   ```bash
   java -version
   mvn -version
   ```
3. Build and start the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
4. Once you see `Started StudentRestApplication`, open a browser or API client to:
   - `http://localhost:8080/students`
   - `http://localhost:8080/students/1`
5. Stop the server anytime with `Ctrl + C`.
