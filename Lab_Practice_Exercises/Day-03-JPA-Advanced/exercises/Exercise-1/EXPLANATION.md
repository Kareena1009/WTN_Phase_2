# Exercise 1: Pagination and Sorting with Spring Data JPA

## Implementation Explanation

This project uses Spring Data JPA's `Pageable`, `PageRequest`, `Page<T>`, and `Sort` APIs against 10 realistic student records so multi-page results are immediately visible:

1. **`GET /students?page=0&size=3&sortBy=studentId&direction=asc`**: Fetches students page by page and wraps the result in `PagedResponse<Student>` (`content`, `pageNumber`, `pageSize`, `totalElements`, `totalPages`, `first`, `last`).
2. **`GET /students/sort/name?direction=asc|desc`**: Sorts all students alphabetically by `studentName`.
3. **`GET /students/sort/marks?direction=asc|desc`**: Sorts all students numerically by `marks`.
4. **`GET /students/department/{department}?page=0&size=2&sortBy=marks&direction=desc`**: Filters by department case-insensitively with combined pagination and sorting.
5. **Sort-field allowlist**: `StudentService` validates `sortBy` against allowed entity fields (`studentId`, `studentName`, `department`, `email`, `marks`) to prevent invalid property exceptions.

## Sample Input and Output

**Request:** `GET http://localhost:8080/students?page=0&size=3&sortBy=marks&direction=desc`

**Response (`200 OK`):**
```json
{
  "content": [
    {
      "studentId": 4,
      "studentName": "Ananya Iyer",
      "department": "Data Science",
      "email": "ananya.iyer@college.edu",
      "marks": 95.5
    },
    {
      "studentId": 2,
      "studentName": "Priya Nair",
      "department": "Electronics",
      "email": "priya.nair@college.edu",
      "marks": 92.0
    },
    {
      "studentId": 6,
      "studentName": "Meera Krishnan",
      "department": "Computer Science",
      "email": "meera.krishnan@college.edu",
      "marks": 91.0
    }
  ],
  "pageNumber": 0,
  "pageSize": 3,
  "totalElements": 10,
  "totalPages": 4,
  "first": true,
  "last": false
}
```

## Exact Instructions to Execute

### Option A: H2 Profile (No MySQL Required)
```bash
cd Day-03-JPA-Advanced/exercises/Exercise-1
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```

### Option B: MySQL
1. Run `studentdb_pagination_data.sql` in MySQL.
2. Set `MYSQL_PASSWORD` (or edit `application.properties`).
3. Run `mvn spring-boot:run`.
