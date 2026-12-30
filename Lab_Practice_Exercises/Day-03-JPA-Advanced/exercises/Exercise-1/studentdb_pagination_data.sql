-- Day 03 Exercise 1: 10 Realistic Students for Meaningful Multi-Page Pagination
CREATE DATABASE IF NOT EXISTS studentdb
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE studentdb;

DROP TABLE IF EXISTS students;

CREATE TABLE students (
    student_id   BIGINT       NOT NULL AUTO_INCREMENT,
    student_name VARCHAR(100) NOT NULL,
    department   VARCHAR(100) NOT NULL,
    email        VARCHAR(150) NOT NULL UNIQUE,
    marks        DOUBLE       NOT NULL,
    PRIMARY KEY (student_id)
);

INSERT INTO students (student_name, department, email, marks) VALUES
    ('Aarav Sharma',    'Computer Science',       'aarav.sharma@college.edu',    88.5),
    ('Priya Nair',      'Electronics',            'priya.nair@college.edu',      92.0),
    ('Rohan Verma',     'Information Technology', 'rohan.verma@college.edu',     76.0),
    ('Ananya Iyer',     'Data Science',           'ananya.iyer@college.edu',     95.5),
    ('Karthik Reddy',   'Mechanical',             'karthik.reddy@college.edu',   64.0),
    ('Meera Krishnan',  'Computer Science',       'meera.krishnan@college.edu',  91.0),
    ('Vikram Joshi',    'Computer Science',       'vikram.joshi@college.edu',    84.0),
    ('Sneha Patil',     'Electronics',            'sneha.patil@college.edu',     89.0),
    ('Aditya Kulkarni', 'Data Science',           'aditya.kulkarni@college.edu', 78.5),
    ('Divya Menon',     'Information Technology', 'divya.menon@college.edu',     86.5);
