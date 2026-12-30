-- =====================================================================
-- Day 02 Exercise 3: MySQL Record Verification Script
-- Database: studentdb
-- Prerequisite: Run Exercise 1 or Exercise 2 SQL script first.
-- =====================================================================

-- 1. Select the database and inspect schema
USE studentdb;
SHOW TABLES;
DESCRIBE students;

-- 2. View all student records ordered by ID
SELECT student_id, student_name, department, email, marks
FROM students
ORDER BY student_id ASC;

-- 3. Total record count
SELECT COUNT(*) AS total_students
FROM students;

-- 4. Filter by department (mirrors findByDepartment)
SELECT student_id, student_name, email, marks
FROM students
WHERE department = 'Computer Science';

-- 5. Filter by exact student name (mirrors findByStudentName)
SELECT student_id, student_name, department, email, marks
FROM students
WHERE student_name = 'Priya Nair';

-- 6. Filter by marks threshold (mirrors findByMarksGreaterThan)
SELECT student_id, student_name, department, marks
FROM students
WHERE marks > 85.0
ORDER BY marks DESC;

-- 7. Summary statistics using GROUP BY department
SELECT
    department,
    COUNT(*)                AS student_count,
    ROUND(AVG(marks), 2)    AS average_marks,
    MIN(marks)              AS min_marks,
    MAX(marks)              AS max_marks
FROM students
GROUP BY department
ORDER BY average_marks DESC;

-- 8. Departments whose average marks exceed 85
SELECT
    department,
    ROUND(AVG(marks), 2) AS average_marks
FROM students
GROUP BY department
HAVING AVG(marks) > 85.0;

-- 9. Check for duplicate emails (integrity verification — expects 0 rows)
SELECT email, COUNT(*) AS occurrences
FROM students
GROUP BY email
HAVING COUNT(*) > 1;
