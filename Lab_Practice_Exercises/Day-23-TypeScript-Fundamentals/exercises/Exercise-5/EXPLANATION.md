# Exercise 5 — Interfaces

## Overview
Defines four domain interfaces (`IStudent`, `ICourse`, `IGradable`, `IStudentService`) featuring `readonly` and optional (`?`) properties, and implements them in concrete TypeScript classes.

## Implementation Explanation
- **`src/interfaces.ts`**: Declares `IStudent` (with `readonly id` and optional `scholarshipAmount?`), `ICourse` (with `readonly code` and optional `prerequisites?`), `IGradable`, and `IStudentService`.
- **`src/student-impl.ts`**: `StudentRecord` implements both `IStudent` and `IGradable`, enforcing contract properties and providing `calculateGrade()`, `isPassed()`, and `enroll()`.
- **`src/student-service.ts`**: `InMemoryStudentService` implements `IStudentService` with defensive copies and duplicate-ID protection.
- **`src/index.ts`**: Populates the service with the 5 students, lists courses, renders summaries, and queries by ID and department.

## How to Run
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-5
npm install
npm run build
npm start
```

## Sample Input
5 `IStudent` records and 2 `ICourse` entries (`CS301`, `DS402`).

## Expected Output
```text
=== Day 23 Exercise 5: TypeScript Interfaces ===

Courses Catalog:
  CS301: Full-Stack Web Engineering (4 credits) | Prerequisites: None
  DS402: Applied Machine Learning (4 credits) | Prerequisites: MATH201, CS204

All Student Records via IGradable + IStudent:
  [#101] Aarav Sharma (Computer Science) - 88.5% | Grade: A | Passed: true | Scholarship: $1000
  [#102] Priya Nair (Electronics) - 92% | Grade: A+ | Passed: true | Scholarship: $1500
  [#103] Rohan Verma (Information Technology) - 76% | Grade: B | Passed: true
  [#104] Ananya Iyer (Data Science) - 95.5% | Grade: A+ | Passed: true | Scholarship: $2500
  [#105] Karthik Reddy (Mechanical) - 64% | Grade: C | Passed: true

Lookup by ID (104):
  { id: 104, name: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5, scholarshipAmount: 2500 }

Lookup by Department ('Electronics'):
  [ { id: 102, name: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92, scholarshipAmount: 1500 } ]
```
