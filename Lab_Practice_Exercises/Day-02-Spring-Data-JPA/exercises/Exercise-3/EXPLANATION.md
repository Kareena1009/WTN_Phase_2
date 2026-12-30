# Exercise 3: Verify the Records in MySQL

## Implementation Explanation

After persisting student records via the Spring Boot JPA application (Exercises 1 and 2), it is important to independently confirm database schema integrity and stored row values directly inside MySQL. `verify_records.sql` provides nine targeted checks covering table structure, full row dumps, record counts, `WHERE` filters mirroring our Spring Data derived queries, `GROUP BY` aggregations, `HAVING` thresholds, and duplicate-email validation.

## Sample Input and Output

Running `SELECT COUNT(*) AS total_students FROM students;` returns `5` after Exercise 1 seeding (or `7` after Exercise 2 seeding). Full expected result tables for every query are documented in `expected_outputs.md`.

## Exact Instructions to Execute

### Method 1: MySQL Command Line Client (CLI)
1. Ensure the MySQL service is running.
2. Run the verification script against `studentdb`:
   ```bash
   mysql -u root -p studentdb < verify_records.sql
   ```
3. Or open an interactive session:
   ```bash
   mysql -u root -p
   USE studentdb;
   SOURCE C:/path/to/Day-02-Spring-Data-JPA/exercises/Exercise-3/verify_records.sql;
   ```
4. Compare each printed table against `expected_outputs.md`.

### Method 2: MySQL Workbench
1. Launch **MySQL Workbench** and connect to your local MySQL instance (`localhost:3306`, user `root`).
2. In the left **Schemas** panel, expand `studentdb` → **Tables** → right-click `students` → **Select Rows - Limit 1000** to visually confirm rows.
3. Click **File → Open SQL Script...** and choose `verify_records.sql`.
4. Click the **Execute (⚡)** icon to run all queries and inspect each Result Grid tab.
5. Verify a record added via `POST /students` in Postman appears immediately after refreshing the Result Grid.
