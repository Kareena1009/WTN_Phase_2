-- =====================================================================
-- Day-08 Exercise-3: Separate Databases / Schemas per Microservice
-- Database-per-Service Pattern: student_service_db, course_service_db, marks_service_db
-- =====================================================================

-- 1. Student Service Database (Port 8081)
CREATE DATABASE IF NOT EXISTS student_service_db;
USE student_service_db;

CREATE TABLE IF NOT EXISTS students (
    student_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    department VARCHAR(80) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE
);

INSERT INTO students (student_name, department, email) VALUES
('Aarav Sharma', 'Computer Science', 'aarav.sharma@college.edu'),
('Priya Nair', 'Electronics', 'priya.nair@college.edu'),
('Rohan Verma', 'Information Technology', 'rohan.verma@college.edu'),
('Ananya Iyer', 'Data Science', 'ananya.iyer@college.edu'),
('Karthik Reddy', 'Mechanical', 'karthik.reddy@college.edu');

-- 2. Course Service Database (Port 8082)
CREATE DATABASE IF NOT EXISTS course_service_db;
USE course_service_db;

CREATE TABLE IF NOT EXISTS courses (
    course_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_name VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    credits INT NOT NULL
);

INSERT INTO courses (course_code, course_name, department, credits) VALUES
('CS301', 'Spring Boot & Microservices', 'Computer Science', 4),
('EC204', 'Digital Signal Processing', 'Electronics', 4),
('IT305', 'Cloud Native Architecture', 'Information Technology', 3),
('DS401', 'Applied Machine Learning', 'Data Science', 4),
('ME202', 'Thermodynamics', 'Mechanical', 3);

-- 3. Marks Service Database (Port 8083)
-- Note: References student_id & course_id logically (NO cross-DB foreign keys!)
CREATE DATABASE IF NOT EXISTS marks_service_db;
USE marks_service_db;

CREATE TABLE IF NOT EXISTS marks (
    mark_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    score DOUBLE NOT NULL,
    grade VARCHAR(5) NOT NULL
);

INSERT INTO marks (student_id, course_id, score, grade) VALUES
(1, 1, 88.5, 'A'),
(2, 2, 92.0, 'A+'),
(3, 3, 76.0, 'B'),
(4, 4, 95.5, 'A+'),
(5, 5, 64.0, 'C');
