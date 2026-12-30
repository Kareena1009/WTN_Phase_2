# Exercise 3 — `Student` Class

## Overview
Implements an encapsulated `Student` class showcasing TypeScript access modifiers (`public`, `private`, `readonly`), constructor validation, and domain methods (`getDetails()`, `calculateGrade()`, `isPassed()`, `updateMarks()`).

## Implementation Explanation
- `public readonly id: number` prevents modification after construction.
- `private marks: number` ensures marks can only be changed through `updateMarks()`, which validates the `[0, 100]` range.
- `private readonly passingThreshold = 40` stores the immutable pass rule.
- `calculateGrade()` maps numeric scores to letter grades (`A+`, `A`, `B`, `C`, `D`, `F`).
- `isPassed()` evaluates pass/fail status against `passingThreshold`.
- `getDetails()` returns a single formatted summary line.

## How to Run
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-3
npm install
npm run build
npm start
```

## Sample Input
- `new Student(101, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5)`
- `new Student(105, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0)`
- Updates: Karthik `64.0 -> 78.5`, Aarav `88.5 -> 91.0`, invalid attempt `120`.

## Expected Output
```text
=== Day 23 Exercise 3: Student Class ===

Initial Records:
[#101] Aarav Sharma | Computer Science | aarav.sharma@college.edu | Marks: 88.5 | Grade: A | PASS
[#105] Karthik Reddy | Mechanical | karthik.reddy@college.edu | Marks: 64.0 | Grade: C | PASS

Updating Karthik Reddy's marks after re-evaluation (64.0 -> 78.5)...
[#105] Karthik Reddy | Mechanical | karthik.reddy@college.edu | Marks: 78.5 | Grade: B | PASS
Updated grade: B, Passed: true

Updating Aarav Sharma's marks with lab bonus (88.5 -> 91.0)...
[#101] Aarav Sharma | Computer Science | aarav.sharma@college.edu | Marks: 91.0 | Grade: A+ | PASS

Testing validation guard for out-of-range marks:
Caught expected error: Cannot update marks for Karthik Reddy: 120 is outside [0, 100].
```
