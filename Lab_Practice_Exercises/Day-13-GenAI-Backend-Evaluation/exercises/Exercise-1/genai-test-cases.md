# Exercise 1: Using GenAI to Generate Sample REST API Test Cases

## GenAI Prompt Used
> "Act as a Senior QA Engineer. Generate comprehensive REST API test cases (positive, negative, boundary, and validation) for a Spring Boot `StudentController` exposing `GET /api/students`, `GET /api/students/{id}`, `POST /api/students`, `PUT /api/students/{id}`, and `DELETE /api/students/{id}` with fields `studentName`, `department`, `email`, and `marks` (0–100)."

## Generated & Verified Test Case Matrix

| ID | Category | Endpoint | Input / Scenario | Expected Status | Verified? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TC-01 | Positive | `GET /api/students` | Fetch all students | `200 OK` | Yes |
| TC-02 | Positive | `GET /api/students/1` | Existing student ID `1` | `200 OK` | Yes |
| TC-03 | Negative | `GET /api/students/999` | Non-existent student ID | `404 Not Found` | Yes |
| TC-04 | Positive | `POST /api/students` | Valid student JSON | `201 Created` | Yes |
| TC-05 | Validation | `POST /api/students` | Blank `studentName` | `400 Bad Request` | Yes |
| TC-06 | Validation | `POST /api/students` | Invalid `email` format | `400 Bad Request` | Yes |
| TC-07 | Boundary | `POST /api/students` | `marks = 0.0` (lower bound) | `201 Created` | Yes |
| TC-08 | Boundary | `POST /api/students` | `marks = 100.0` (upper bound) | `201 Created` | Yes |
| TC-09 | Boundary | `POST /api/students` | `marks = -0.1` or `100.1` | `400 Bad Request` | Yes |
| TC-10 | Negative | `POST /api/students` | Duplicate `email` | `409 Conflict` | Yes |
| TC-11 | Positive | `PUT /api/students/1` | Valid update payload | `200 OK` | Yes |
| TC-12 | Negative | `DELETE /api/students/999` | Delete missing ID | `404 Not Found` | Yes |

See [StudentApiGenAiTests.java](./StudentApiGenAiTests.java) for the executable JUnit 5 + MockMvc test class.
