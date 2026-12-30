# Sample Requests and Responses — Day 01 Student REST API

Base URL: `http://localhost:8080`

## 1. GET All Students
- **Request:** `GET /students`
- **Status:** `200 OK`
- **Response Body:**
```json
[
  {
    "studentId": 1,
    "studentName": "Aarav Sharma",
    "department": "Computer Science",
    "email": "aarav.sharma@college.edu",
    "marks": 88.5
  },
  {
    "studentId": 2,
    "studentName": "Priya Nair",
    "department": "Electronics",
    "email": "priya.nair@college.edu",
    "marks": 92.0
  },
  {
    "studentId": 3,
    "studentName": "Rohan Verma",
    "department": "Information Technology",
    "email": "rohan.verma@college.edu",
    "marks": 76.0
  },
  {
    "studentId": 4,
    "studentName": "Ananya Iyer",
    "department": "Data Science",
    "email": "ananya.iyer@college.edu",
    "marks": 95.5
  },
  {
    "studentId": 5,
    "studentName": "Karthik Reddy",
    "department": "Mechanical",
    "email": "karthik.reddy@college.edu",
    "marks": 64.0
  }
]
```

## 2. GET Student by ID (Found)
- **Request:** `GET /students/1`
- **Status:** `200 OK`
- **Response Body:**
```json
{
  "studentId": 1,
  "studentName": "Aarav Sharma",
  "department": "Computer Science",
  "email": "aarav.sharma@college.edu",
  "marks": 88.5
}
```

## 3. GET Student by ID (Not Found)
- **Request:** `GET /students/999`
- **Status:** `404 Not Found`
- **Response Body:**
```json
{
  "error": "Not Found",
  "message": "Student not found with id: 999"
}
```

## 4. POST Create Student
- **Request:** `POST /students`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
```json
{
  "studentName": "Meera Krishnan",
  "department": "Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 89.5
}
```
- **Status:** `201 Created`
- **Response Header:** `Location: /students/6`
- **Response Body:**
```json
{
  "studentId": 6,
  "studentName": "Meera Krishnan",
  "department": "Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 89.5
}
```

## 5. PUT Update Student (Found)
- **Request:** `PUT /students/6`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
```json
{
  "studentName": "Meera Krishnan",
  "department": "AI & Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 93.0
}
```
- **Status:** `200 OK`
- **Response Body:**
```json
{
  "studentId": 6,
  "studentName": "Meera Krishnan",
  "department": "AI & Cyber Security",
  "email": "meera.krishnan@college.edu",
  "marks": 93.0
}
```

## 6. PUT Update Student (Not Found)
- **Request:** `PUT /students/999`
- **Status:** `404 Not Found`
- **Response Body:**
```json
{
  "error": "Not Found",
  "message": "Student not found with id: 999"
}
```

## 7. DELETE Student (Found)
- **Request:** `DELETE /students/6`
- **Status:** `204 No Content`
- **Response Body:** *(empty)*

## 8. DELETE Student (Not Found)
- **Request:** `DELETE /students/999`
- **Status:** `404 Not Found`
- **Response Body:**
```json
{
  "error": "Not Found",
  "message": "Student not found with id: 999"
}
```
