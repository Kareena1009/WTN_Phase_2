# Exercise 2: Testing All Student REST Endpoints Using Postman

## Implementation Explanation

This exercise verifies every endpoint implemented in Exercise 1 using:

1. **`Day-01-Student-REST.postman_collection.json`**: An importable Postman v2.1 collection with 8 automated requests (`GET` all, `GET` by ID, `GET` 404, `POST` 201, `PUT` 200, `PUT` 404, `DELETE` 204, `DELETE` 404). Each request includes JavaScript `pm.test(...)` assertions and chains the created `studentId` into subsequent `PUT` and `DELETE` calls using a collection variable (`{{createdStudentId}}`).
2. **`test-endpoints.ps1`**: Windows PowerShell script for quick command-line verification using `Invoke-RestMethod` and `Invoke-WebRequest`.
3. **`test-endpoints.sh`**: Cross-platform Bash script using `curl`.
4. **`sample-requests-responses.md`**: Reference table of exact request payloads, HTTP headers, status codes, and response JSON bodies.

## Sample Input and Output

- **POST** `http://localhost:8080/students` with `{"studentName":"Meera Krishnan","department":"Cyber Security","email":"meera.krishnan@college.edu","marks":89.5}` returns `201 Created`, header `Location: /students/6`, and the created student object.
- **GET** `http://localhost:8080/students/999` returns `404 Not Found` with `{"error":"Not Found","message":"Student not found with id: 999"}`.
- **DELETE** `http://localhost:8080/students/6` returns `204 No Content`.

## Exact Instructions to Execute

### Option A: Postman UI
1. Start the Exercise 1 application:
   ```bash
   cd ../Exercise-1
   mvn spring-boot:run
   ```
2. Open Postman → **Import** → select `Day-01-Student-REST.postman_collection.json`.
3. Click the collection name → **Run** → **Run Day 01 - Student REST API**.
4. Confirm all 8 requests pass their test assertions (green checks).

### Option B: PowerShell (Windows)
```powershell
cd Day-01-Spring-REST/exercises/Exercise-2
.\test-endpoints.ps1
```

### Option C: Bash / Git Bash / WSL
```bash
cd Day-01-Spring-REST/exercises/Exercise-2
chmod +x test-endpoints.sh
./test-endpoints.sh
```
