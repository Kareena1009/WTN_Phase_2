# Day 05: Spring Testing and Mocking

## 1. Day Number and Topic Name
**Day 05 — Spring Testing and Mocking**

## 2. Objective of the Day
Build confidence in automated backend testing using JUnit 5 for unit tests, Mockito for dependency isolation, and `MockMvc` for HTTP controller integration tests.

## 3. Concepts Covered
- JUnit 5 (`@Test`, `@BeforeEach`, `@DisplayName`, `assertEquals`, `assertThrows`)
- CRUD service testing (creation, retrieval, not-found handling, deletion)
- Mockito (`@ExtendWith(MockitoExtension.class)`, `@Mock`, `@InjectMocks`, `when()`, `thenReturn()`, `verify()`, `times()`, `never()`)
- `MockMvc` (`@SpringBootTest`, `@AutoConfigureMockMvc`, `perform(get/post)`, `status()`, `jsonPath()`)

## 4. Exercises Included
- **Exercise 1**: JUnit 5 test cases for `StudentService` (`exercises/Exercise-1`)
- **Exercise 2**: Test creation, retrieval, not found, deletion (`exercises/Exercise-2`)
- **Exercise 3**: Mockito mocking & verification (`exercises/Exercise-3`)
- **Exercise 4**: REST endpoint tests using `MockMvc` (`exercises/Exercise-4`)

## 5. Problem Statements
- **Exercise 1**: Write JUnit test cases for `StudentService`.
- **Exercise 2**: Test student creation, retrieval, student not found, and student deletion.
- **Exercise 3**: Use `@Mock`, `@InjectMocks`, `when()`, `thenReturn()`, and `verify()`.
- **Exercise 4**: Write integration tests for REST endpoints using `MockMvc`.

## 6. Technologies and Dependencies Used
- Java 17
- Spring Boot 3.3.5 (`spring-boot-starter-test`: JUnit Jupiter, Mockito, MockMvc, Hamcrest/JsonPath)
- Maven Surefire

## 7. Explanation of the Solution
Each exercise isolates one layer of the Spring testing pyramid: pure JUnit unit tests (Ex 1–2), mocked repository unit tests (Ex 3), and full HTTP request/response serialization & validation tests via `MockMvc` (Ex 4).

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/test/.../StudentServiceTest.java` — JUnit 5 assertions
- `exercises/Exercise-2/src/test/.../StudentCrudTest.java` — 4 CRUD scenario tests
- `exercises/Exercise-3/src/test/.../StudentServiceMockitoTest.java` — Mockito `@Mock` & `verify()`
- `exercises/Exercise-4/src/test/.../StudentControllerMockMvcTest.java` — `MockMvc` HTTP tests

## 9. Steps to Run the Tests
```bash
cd exercises/Exercise-3   # or Exercise-1, Exercise-2, Exercise-4
mvn test
```

## 10. Expected Output
All test suites compile cleanly and report `Failures: 0, Errors: 0, Skipped: 0`.

## 11. Sample API Requests and Responses
Tested automatically via `MockMvc` in Exercise 4:
- `GET /api/students` → `200 OK`
- `GET /api/students/9999` → `404 Not Found`
- `POST /api/students` (valid JSON) → `201 Created`
- `POST /api/students` (invalid email) → `400 Bad Request`

## 12. Screenshots Section
Capture terminal output of `mvn test` showing green test summaries for all 4 exercises.

## 13. What I Learned
- `@Mock` + `@InjectMocks` keep unit tests fast and deterministic without needing a database.
- `MockMvc` verifies routing, `@Valid` binding, HTTP status codes, and JSON serialization together.
