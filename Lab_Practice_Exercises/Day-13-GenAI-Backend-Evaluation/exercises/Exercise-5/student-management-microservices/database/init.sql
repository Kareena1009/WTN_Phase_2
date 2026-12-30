-- MySQL Databases for Student Management Microservices Mini Project
CREATE DATABASE IF NOT EXISTS student_service_db;
CREATE DATABASE IF NOT EXISTS course_service_db;
CREATE DATABASE IF NOT EXISTS marks_service_db;

USE student_service_db;
CREATE TABLE IF NOT EXISTS students (
    student_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    department VARCHAR(80) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    marks DOUBLE NOT NULL
);

USE course_service_db;
CREATE TABLE IF NOT EXISTS courses (
    course_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    course_code VARCHAR(20) NOT NULL UNIQUE,
    course_name VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    credits INT NOT NULL
);

USE marks_service_db;
CREATE TABLE IF NOT EXISTS marks (
    mark_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    score DOUBLE NOT NULL,
    grade VARCHAR(10) NOT NULL
);
