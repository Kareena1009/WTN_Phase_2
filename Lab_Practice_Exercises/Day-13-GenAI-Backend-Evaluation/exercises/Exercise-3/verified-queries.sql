-- Day-13 Exercise-3: GenAI-Generated & Human-Verified SQL Queries

-- 1. Department-wise student count, average, min, and max marks
SELECT department,
       COUNT(*) AS total_students,
       ROUND(AVG(marks), 2) AS avg_marks,
       MAX(marks) AS highest_marks,
       MIN(marks) AS lowest_marks
FROM students
GROUP BY department
ORDER BY avg_marks DESC;

-- 2. Rank students within each department using window functions (MySQL 8+)
SELECT student_id,
       student_name,
       department,
       marks,
       DENSE_RANK() OVER (PARTITION BY department ORDER BY marks DESC) AS dept_rank
FROM students;

-- 3. Find students scoring above the overall class average
SELECT student_id, student_name, department, marks
FROM students
WHERE marks > (SELECT AVG(marks) FROM students)
ORDER BY marks DESC;

-- 4. Paginated top performers (Page 1, Size 3)
SELECT student_id, student_name, department, marks
FROM students
ORDER BY marks DESC
LIMIT 3 OFFSET 0;
