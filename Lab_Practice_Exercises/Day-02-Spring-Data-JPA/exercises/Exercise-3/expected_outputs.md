# Expected Tabular Outputs — `verify_records.sql`

The tables below reflect the 5 core students seeded by `Exercise-1/studentdb_schema_and_data.sql`. (If you ran `Exercise-2`, two extra students — Vikram Joshi and Sneha Patil — will also appear.)

## Query 1: `DESCRIBE students;`
| Field | Type | Null | Key | Default | Extra |
|---|---|---|---|---|---|
| student_id | bigint | NO | PRI | NULL | auto_increment |
| student_name | varchar(100) | NO | | NULL | |
| department | varchar(100) | NO | | NULL | |
| email | varchar(150) | NO | UNI | NULL | |
| marks | double | NO | | NULL | |

## Query 2: All Student Records
| student_id | student_name | department | email | marks |
|---|---|---|---|---|
| 1 | Aarav Sharma | Computer Science | aarav.sharma@college.edu | 88.5 |
| 2 | Priya Nair | Electronics | priya.nair@college.edu | 92 |
| 3 | Rohan Verma | Information Technology | rohan.verma@college.edu | 76 |
| 4 | Ananya Iyer | Data Science | ananya.iyer@college.edu | 95.5 |
| 5 | Karthik Reddy | Mechanical | karthik.reddy@college.edu | 64 |

## Query 3: Total Record Count
| total_students |
|---|
| 5 |

## Query 4: Filter by Department (`Computer Science`)
| student_id | student_name | email | marks |
|---|---|---|---|
| 1 | Aarav Sharma | aarav.sharma@college.edu | 88.5 |

## Query 5: Filter by Student Name (`Priya Nair`)
| student_id | student_name | department | email | marks |
|---|---|---|---|---|
| 2 | Priya Nair | Electronics | priya.nair@college.edu | 92 |

## Query 6: Students with Marks > 85.0
| student_id | student_name | department | marks |
|---|---|---|---|
| 4 | Ananya Iyer | Data Science | 95.5 |
| 2 | Priya Nair | Electronics | 92 |
| 1 | Aarav Sharma | Computer Science | 88.5 |

## Query 7: Department Summary (`GROUP BY`)
| department | student_count | average_marks | min_marks | max_marks |
|---|---|---|---|---|
| Data Science | 1 | 95.5 | 95.5 | 95.5 |
| Electronics | 1 | 92 | 92 | 92 |
| Computer Science | 1 | 88.5 | 88.5 | 88.5 |
| Information Technology | 1 | 76 | 76 | 76 |
| Mechanical | 1 | 64 | 64 | 64 |

## Query 8: Departments with Average Marks > 85.0 (`HAVING`)
| department | average_marks |
|---|---|
| Data Science | 95.5 |
| Electronics | 92 |
| Computer Science | 88.5 |

## Query 9: Duplicate Email Check
*(0 rows returned — unique constraint intact)*
