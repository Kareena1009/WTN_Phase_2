# Exercise 2 — Core TypeScript Constructs

## Overview
Demonstrates foundational TypeScript features across four modular source files: variables and data types, arrays and higher-order methods, typed functions, and loops with conditional branching.

## Implementation Explanation
- **`src/01-variables-and-types.ts`**: Covers `let` vs `const`, `string`, `number`, `boolean`, tuple `[number, string, number]`, string enum `Department`, union `number | string`, `any`, and `unknown` with safe `typeof` narrowing.
- **`src/02-arrays-and-methods.ts`**: Uses the 5 student records to showcase `push()`, `map()`, `filter()`, and `reduce()`.
- **`src/03-functions.ts`**: Implements typed return values, default parameters (`maxMarks = 100`), optional parameters (`department?`), and arrow functions (`isHonorRoll`, `addBonusMarks`).
- **`src/04-loops-and-conditions.ts`**: Combines `for`, `for...of`, and `while` loops with `if/else if/else`, `switch`, and ternary expressions to grade all 5 students.
- **`src/index.ts`**: Runs all four demo modules sequentially.

## How to Run
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-2
npm install
npm run build
npm start
```

## Sample Input
Built-in dataset of 5 students (`Aarav Sharma` 88.5, `Priya Nair` 92.0, `Rohan Verma` 76.0, `Ananya Iyer` 95.5, `Karthik Reddy` 64.0).

## Expected Output
```text
=== Day 23 Exercise 2: TypeScript Core Language Constructs ===

--- 1. Variables & Data Types ---
College: National Institute of Technology
Semester (updated via let): 7, Active: true
Tuple -> ID: 104, Name: Ananya Iyer, Marks: 95.5
Enum Department -> Computer Science
Union (number): 101
Union (string): WTN-2026-101
any value (reassigned): 88.5
unknown narrowed to string: priya.nair@college.edu

--- 2. Arrays & Higher-Order Methods ---
Total students after push(): 5
Names (map): Aarav Sharma, Priya Nair, Rohan Verma, Ananya Iyer, Karthik Reddy
Distinction >= 85 (filter): Aarav Sharma (88.5), Priya Nair (92), Ananya Iyer (95.5)
Total Marks (reduce): 416.0
Average Marks: 83.20

--- 3. Functions ---
Percentage (default max=100): 88.5%
Percentage (out of 120): 80%
Priya Nair <priya.nair@college.edu>
Aarav Sharma [Computer Science] <aarav.sharma@college.edu>
Ananya (95.5) Honor Roll? true
Rohan (76.0) Honor Roll? false
Karthik (64.0) with bonus: 69

--- 4. Loops & Conditions ---
Classic for loop with if/else, switch, and ternary:
  1. Aarav Sharma -> 88.5% | Grade: A (Excellent) | PASS
  2. Priya Nair -> 92% | Grade: A+ (Outstanding) | PASS
  3. Rohan Verma -> 76% | Grade: B (Good) | PASS
  4. Ananya Iyer -> 95.5% | Grade: A+ (Outstanding) | PASS
  5. Karthik Reddy -> 64% | Grade: C (Satisfactory) | PASS
Students scoring >= 80 (for...of): 3
Running sum via while loop: 416.0

=== All demos completed successfully ===
```
