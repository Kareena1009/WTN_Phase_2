# Exercise 6 — Array of `Student` Objects

## Overview
Creates an array of 5 `Student` instances and applies typed filtering, department grouping, summary statistics, and formatted `console.table()` reporting.

## Implementation Explanation
- **`src/student.ts`**: Uses TypeScript parameter properties in the constructor and exposes `calculateGrade()`, `isPassed()`, and `toTableRow()`.
- **`src/analytics.ts`**: Provides pure functions:
  - `getTopScorers()` — filters students scoring `>= 85` and sorts descending without mutating input.
  - `groupByDepartment()` — builds a `Record<string, Student[]>` dictionary using `reduce()`.
  - `computeClassStats()` — computes total count, class average, highest/lowest scorer, and pass rate.
- **`src/index.ts`**: Runs all reports against the 5 sample students.

## How to Run
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-6
npm install
npm run build
npm start
```

## Sample Input
Array of 5 `Student` objects: Aarav Sharma (88.5), Priya Nair (92.0), Rohan Verma (76.0), Ananya Iyer (95.5), Karthik Reddy (64.0).

## Expected Output
```text
=== Day 23 Exercise 6: Student Array & Analytics ===

1. All Students (Formatted Table):
┌─────────┬─────┬─────────────────┬──────────────────────────┬────────────────────────────┬───────┬───────┬────────┐
│ (index) │ ID  │ Name            │ Department               │ Email                      │ Marks │ Grade │ Status │
├─────────┼─────┼─────────────────┼──────────────────────────┼────────────────────────────┼───────┼───────┼────────┤
│ 0       │ 101 │ 'Aarav Sharma'  │ 'Computer Science'       │ 'aarav.sharma@college.edu' │ 88.5  │ 'A'   │ 'PASS' │
│ 1       │ 102 │ 'Priya Nair'    │ 'Electronics'            │ 'priya.nair@college.edu'   │ 92    │ 'A+'  │ 'PASS' │
│ 2       │ 103 │ 'Rohan Verma'   │ 'Information Technology' │ 'rohan.verma@college.edu'  │ 76    │ 'B'   │ 'PASS' │
│ 3       │ 104 │ 'Ananya Iyer'   │ 'Data Science'           │ 'ananya.iyer@college.edu'  │ 95.5  │ 'A+'  │ 'PASS' │
│ 4       │ 105 │ 'Karthik Reddy' │ 'Mechanical'             │ 'karthik.reddy@college.edu'│ 64    │ 'C'   │ 'PASS' │
└─────────┴─────┴─────────────────┴──────────────────────────┴────────────────────────────┴───────┴───────┴────────┘
2. Top Scorers (marks >= 85, sorted descending):
   - Ananya Iyer (Data Science): 95.5% [A+]
   - Priya Nair (Electronics): 92% [A+]
   - Aarav Sharma (Computer Science): 88.5% [A]

3. Grouped by Department:
   - Computer Science (1): Aarav Sharma | Avg: 88.5%
   - Electronics (1): Priya Nair | Avg: 92.0%
   - Information Technology (1): Rohan Verma | Avg: 76.0%
   - Data Science (1): Ananya Iyer | Avg: 95.5%
   - Mechanical (1): Karthik Reddy | Avg: 64.0%

4. Class Summary Statistics:
   Total Students : 5
   Class Average  : 83.20%
   Highest Scorer : Ananya Iyer (95.5%)
   Lowest Scorer  : Karthik Reddy (64%)
   Pass Rate      : 100.0%
```
