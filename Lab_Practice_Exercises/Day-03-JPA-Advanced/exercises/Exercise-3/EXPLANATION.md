# Exercise 3: Custom JPQL Queries

## Objective
Write and execute custom **JPQL** (`@Query`) and native SQL queries in Spring Data JPA, including:
1. Named parameter range filtering (`BETWEEN :minMarks AND :maxMarks`).
2. Case-insensitive partial name search (`LOWER`, `LIKE`, `CONCAT`).
3. Aggregation with `GROUP BY` mapped directly into a `DepartmentStatsDto` constructor expression.
4. Bulk updates using `@Modifying` and `@Transactional`.
5. Native SQL comparison (`nativeQuery = true`).

## Instructions to Execute
```bash
mvn spring-boot:run
```

## Sample Input & Output

### 1. Marks Range (`GET /api/jpql/students/range?min=80&max=96`)
```json
[
  { "studentId": 4, "studentName": "Ananya Iyer", "department": "Data Science", "email": "ananya.iyer@college.edu", "marks": 95.5 },
  { "studentId": 2, "studentName": "Priya Nair", "department": "Electronics", "email": "priya.nair@college.edu", "marks": 92.0 },
  { "studentId": 1, "studentName": "Aarav Sharma", "department": "Computer Science", "email": "aarav.sharma@college.edu", "marks": 88.5 }
]
```

### 2. Department Statistics (`GET /api/jpql/students/stats`)
```json
[
  { "department": "Data Science", "studentCount": 1, "averageMarks": 95.5 },
  { "department": "Electronics", "studentCount": 1, "averageMarks": 92.0 },
  { "department": "Computer Science", "studentCount": 1, "averageMarks": 88.5 }
]
```

### 3. Apply Bonus Marks (`PUT /api/jpql/students/bonus?department=Mechanical&bonus=5`)
```json
{
  "department": "Mechanical",
  "bonusAdded": 5.0,
  "studentsUpdated": 1
}
```
