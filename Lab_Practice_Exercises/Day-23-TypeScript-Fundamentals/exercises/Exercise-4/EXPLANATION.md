# Exercise 4 — Inheritance & Polymorphism

## Overview
Demonstrates class inheritance in TypeScript with a `Person` base class extended by `Student`, `HonorsStudent` (multilevel inheritance), and `Faculty` (hierarchical inheritance).

## Implementation Explanation
- **`Person`** defines shared fields (`readonly id`, `name`, `protected email`) and base methods (`getRole()`, `introduce()`).
- **`Student extends Person`** calls `super(id, name, email)`, adds `department` and `protected marks`, and overrides `getRole()` and `introduce()`.
- **`HonorsStudent extends Student`** adds `thesisTitle` and `scholarshipAmount`, extending `super.introduce()`.
- **`Faculty extends Person`** adds `department` and `designation` and overrides `introduce()`.
- **`src/index.ts`** stores all subclasses in a `Person[]` array to demonstrate polymorphic method dispatch and `instanceof` narrowing.

## How to Run
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-4
npm install
npm run build
npm start
```

## Sample Input
Instantiates 1 `Person`, 2 `Student` objects (`Aarav Sharma`, `Rohan Verma`), 1 `HonorsStudent` (`Ananya Iyer`), and 1 `Faculty` (`Dr. Meera Kulkarni`).

## Expected Output
```text
=== Day 23 Exercise 4: Inheritance & Polymorphism ===

Polymorphic dispatch over Person[]:
  - [Person #1] Campus Guest (guest@college.edu)
  - [Student #101] Aarav Sharma (aarav.sharma@college.edu) | Dept: Computer Science | Marks: 88.5
  - [Student #103] Rohan Verma (rohan.verma@college.edu) | Dept: Information Technology | Marks: 76.0
  - [Honors Student #104] Ananya Iyer (ananya.iyer@college.edu) | Dept: Data Science | Marks: 95.5 | Thesis: "Federated Anomaly Detection" | Scholarship: $2,500
  - [Faculty #501] Dr. Meera Kulkarni (meera.kulkarni@college.edu) | Associate Professor, Computer Science

Runtime type checks using instanceof:
  Aarav Sharma is a Student (marks: 88.5).
  Rohan Verma is a Student (marks: 76).
  Ananya Iyer is an HonorsStudent (inherits from Student & Person).
  Dr. Meera Kulkarni is Faculty (Associate Professor).
```
