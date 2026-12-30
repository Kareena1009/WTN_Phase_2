USE student_monolith_db;

INSERT INTO departments (department_name, hod_name, building) VALUES
    ('Computer Science', 'Dr. Rajesh Kumar', 'Block A'),
    ('Electronics', 'Dr. Meena Sundaram', 'Block B'),
    ('Information Technology', 'Dr. Suresh Patel', 'Block A'),
    ('Data Science', 'Dr. Kavitha Rao', 'Block C'),
    ('Mechanical', 'Dr. Vikram Joshi', 'Block D');

INSERT INTO students (student_name, department, email, marks, department_id) VALUES
    ('Aarav Sharma', 'Computer Science', 'aarav.sharma@college.edu', 88.5, 1),
    ('Priya Nair', 'Electronics', 'priya.nair@college.edu', 92.0, 2),
    ('Rohan Verma', 'Information Technology', 'rohan.verma@college.edu', 76.0, 3),
    ('Ananya Iyer', 'Data Science', 'ananya.iyer@college.edu', 95.5, 4),
    ('Karthik Reddy', 'Mechanical', 'karthik.reddy@college.edu', 64.0, 5);

INSERT INTO courses (course_code, course_name, credits, department_id) VALUES
    ('CS301', 'Microservices Architecture', 4, 1),
    ('EC302', 'Digital Signal Processing', 4, 2),
    ('IT303', 'Cloud Computing Fundamentals', 3, 3),
    ('DS304', 'Machine Learning Systems', 4, 4),
    ('ME305', 'Thermodynamics II', 3, 5);

INSERT INTO marks (student_id, course_id, score, grade, semester) VALUES
    (1, 1, 88.5, 'A', 'Sem-5'),
    (2, 2, 92.0, 'A+', 'Sem-5'),
    (3, 3, 76.0, 'B+', 'Sem-5'),
    (4, 4, 95.5, 'A+', 'Sem-5'),
    (5, 5, 64.0, 'B', 'Sem-5');
