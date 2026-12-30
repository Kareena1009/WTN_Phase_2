# Exercise 1: Connect Spring Boot with MySQL Using Spring Data JPA

## Implementation Explanation

This exercise replaces Day 01's in-memory map with persistent storage using Spring Data JPA and MySQL:

1. **`studentdb_schema_and_data.sql`**: Creates the `studentdb` database, defines the `students` table with primary key auto-increment and unique email constraint, and seeds 5 realistic student records.
2. **`Student.java`**: Annotated with `@Entity`, `@Table(name = "students")`, `@Id`, `@GeneratedValue(strategy = GenerationType.IDENTITY)`, and `@Column` metadata mapping Java camelCase fields to SQL snake_case columns.
3. **`StudentRepository.java`**: Extends `JpaRepository<Student, Long>`, giving automatic access to `save()`, `findAll()`, `findById()`, `deleteById()`, and `existsById()` without writing boilerplate SQL or DAO implementations.
4. **`StudentService.java` & `StudentController.java`**: Expose full CRUD operations over `/students`.
5. **Dual Profile Support**: Default `application.properties` targets MySQL (`localhost:3306/studentdb`). For environments without MySQL, `application-h2.properties` provides an instant H2 in-memory profile seeded by `data-h2.sql`.

## Sample Input and Output

**Request (`POST /students`):**
```json
{
  "studentName": "Sneha Patil",
  "department": "Computer Science",
  "email": "sneha.patil@college.edu",
  "marks": 91.0
}
```
**Response (`201 Created`):**
```json
{
  "studentId": 6,
  "studentName": "Sneha Patil",
  "department": "Computer Science",
  "email": "sneha.patil@college.edu",
  "marks": 91.0
}
```

## Exact Instructions to Execute

### With MySQL (Recommended)
1. Execute `studentdb_schema_and_data.sql` in MySQL Workbench or CLI:
   ```bash
   mysql -u root -p < studentdb_schema_and_data.sql
   ```
2. Update `spring.datasource.password` in `src/main/resources/application.properties` (or pass environment variable `MYSQL_PASSWORD`).
3. Start the app:
   ```bash
   mvn spring-boot:run
   ```

### Quick Local Verification with H2 (No MySQL Needed)
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```
Open `http://localhost:8080/students` and optionally inspect the DB at `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:studentdb`, user: `sa`, empty password).
