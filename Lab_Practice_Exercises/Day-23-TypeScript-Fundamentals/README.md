# Day 23 — TypeScript Fundamentals

## 1. Day & Topic
- **Day:** 23
- **Topic:** TypeScript Fundamentals
- **Track:** Wipro TalentNext Full-Stack Practice (TypeScript & Angular)

## 2. Objective
Master TypeScript 5.6 fundamentals—toolchain installation, strict static typing, functions, control flow, object-oriented programming (classes, access modifiers, inheritance, polymorphism), interfaces, and array-based data analytics—using realistic student records as the shared domain model.

## 3. Concepts Covered
- Installing and verifying Node.js, npm, and the TypeScript compiler (`tsc`)
- `tsconfig.json` compiler options (`strict`, `target`, `module`, `rootDir`, `outDir`)
- Primitive and advanced types: `string`, `number`, `boolean`, `tuple`, `enum`, union types, `any`, and `unknown` with type narrowing
- Array operations: `push`, `map`, `filter`, `reduce`, `find`, and `forEach`
- Functions: typed parameters, optional (`?`) and default parameters, explicit return types, and arrow functions
- Loops (`for`, `for...of`, `while`) and conditionals (`if/else`, `switch`, ternary operator)
- Classes with `public`, `private`, and `readonly` modifiers, constructors, getters, and methods
- Inheritance with `extends`, `super()`, method overriding, and runtime polymorphism
- Interfaces with `readonly` and optional properties, `implements`, and service contracts
- Working with collections of class instances, grouping, filtering, aggregation, and formatted console tables

## 4. Exercises List
| # | Folder | Title | Key Focus |
|---|---|---|---|
| 1 | `exercises/Exercise-1/` | Install TypeScript | Global & local setup, `tsc -v`, verification scripts, first compilation |
| 2 | `exercises/Exercise-2/` | Core Language Constructs | Variables, types, arrays, functions, loops, conditions |
| 3 | `exercises/Exercise-3/` | `Student` Class | `public`/`private`/`readonly`, constructor, `getDetails`, `calculateGrade`, `isPassed`, `updateMarks` |
| 4 | `exercises/Exercise-4/` | Inheritance & Polymorphism | `Person` → `Student`, `HonorsStudent`, `Faculty` with `super()` and overrides |
| 5 | `exercises/Exercise-5/` | Interfaces | `IStudent`, `ICourse`, `IGradable`, `IStudentService` and implementing classes |
| 6 | `exercises/Exercise-6/` | Array of `Student` Objects | Filtering top scorers, grouping by department, class average, table output |

## 5. Problem Statements
1. **Exercise 1:** Install TypeScript (globally and locally), verify with `tsc -v`, configure `tsconfig.json`, and compile and run `hello.ts` with PowerShell and Bash verification scripts.
2. **Exercise 2:** Write runnable TypeScript programs demonstrating `let`/`const`, primitive and complex types (string, number, boolean, tuple, enum, union, `any`/`unknown`), array methods (`push`/`map`/`filter`/`reduce`), typed/optional/default/arrow functions, loops (`for`, `for...of`, `while`), and conditions (`if/else`, `switch`, ternary).
3. **Exercise 3:** Create a `Student` class with `public`, `private`, and `readonly` properties, a constructor, and methods `getDetails()`, `calculateGrade()`, `isPassed()`, and `updateMarks()`.
4. **Exercise 4:** Implement inheritance with a `Person` base class extended by `Student`, `HonorsStudent`, and `Faculty` subclasses using `super()`, method overriding, and a polymorphism demonstration.
5. **Exercise 5:** Define interfaces `IStudent`, `ICourse`, `IGradable`, and `IStudentService` (with optional and `readonly` properties) and implement them in concrete classes.
6. **Exercise 6:** Create an array of five `Student` objects and display full details, top scorers, department-wise grouping, class average, and a formatted console table.

## 6. Technologies & Dependencies
- **Runtime:** Node.js 20 LTS (or 18+)
- **Package Manager:** npm 10+
- **Compiler:** TypeScript `5.6.3`
- **Dev Dependencies:** `typescript@^5.6.3`, `@types/node@^22.7.5` (in exercises using Node globals where needed)
- **Module System:** CommonJS (compiled to `dist/` for direct `node` execution)

## 7. Solution Explanation
- **Exercise 1** provides a full installation guide (`INSTALLATION-GUIDE.md`), a starter `package.json` and `tsconfig.json`, `hello.ts`, and cross-platform verification scripts (`verify-ts.ps1`, `verify-ts.sh`).
- **Exercise 2** splits language fundamentals into four focused modules (`01-variables-and-types.ts`, `02-arrays-and-methods.ts`, `03-functions.ts`, `04-loops-and-conditions.ts`) orchestrated by `src/index.ts`.
- **Exercise 3** encapsulates marks inside a `private` field validated by `updateMarks()` (range `0–100`), computes letter grades (`A+` through `F`), and prevents accidental ID mutation using `readonly`.
- **Exercise 4** builds a three-branch hierarchy rooted at `Person`, showcasing constructor chaining via `super()`, `protected` state sharing, overridden `introduce()` / `getRole()` methods, and a polymorphic loop over `Person[]`.
- **Exercise 5** separates contracts (`interfaces.ts`) from implementations (`student-impl.ts`, `student-service.ts`), illustrating optional properties (`scholarshipAmount?`, `prerequisites?`), `readonly` identifiers, and CRUD-style service operations.
- **Exercise 6** combines `Student` instances with pure analytics helper functions to filter top scorers (`marks >= 85`), group students into a `Record<string, Student[]>`, calculate min/max/average marks, and print a clean aligned table via `console.table`.

## 8. Important Files
- `exercises/Exercise-1/INSTALLATION-GUIDE.md` — Step-by-step setup and troubleshooting
- `exercises/Exercise-1/hello.ts` — First typed TypeScript program
- `exercises/Exercise-1/verify-ts.ps1` & `verify-ts.sh` — Toolchain verification scripts
- `exercises/Exercise-2/src/01-variables-and-types.ts` — Types, tuples, enums, unions, `unknown`
- `exercises/Exercise-2/src/02-arrays-and-methods.ts` — `push`, `map`, `filter`, `reduce`
- `exercises/Exercise-2/src/03-functions.ts` — Typed, optional, default, arrow functions
- `exercises/Exercise-2/src/04-loops-and-conditions.ts` — Loops and branching constructs
- `exercises/Exercise-3/src/student.ts` — Encapsulated `Student` class
- `exercises/Exercise-4/src/person.ts`, `student.ts`, `honors-student.ts`, `faculty.ts` — Inheritance hierarchy
- `exercises/Exercise-5/src/interfaces.ts`, `student-impl.ts`, `student-service.ts` — Interface contracts & implementations
- `exercises/Exercise-6/src/analytics.ts` & `src/index.ts` — Filtering, grouping, averaging, console table

## 9. Steps to Run
Each exercise is self-contained inside its folder:
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-1
npm install
npm run build
npm start
```
To verify TypeScript installation in Exercise 1:
- **Windows (PowerShell):** `.\verify-ts.ps1`
- **macOS/Linux (Bash):** `chmod +x verify-ts.sh && ./verify-ts.sh`

For Exercises 2–6:
```bash
cd Day-23-TypeScript-Fundamentals/exercises/Exercise-N
npm install
npm run build
npm start
```
(Replace `N` with `2`, `3`, `4`, `5`, or `6`.)

## 10. Expected Output
- **Exercise 1:** Prints `Version 5.6.3` (or installed `tsc` version) and `Hello, TypeScript 5.6.3! Welcome to Wipro TalentNext, Aarav Sharma.`
- **Exercise 2:** Displays typed variables, enum values, union narrowing, array transformations, function results, loop outputs, and grade decisions.
- **Exercise 3:** Shows formatted student details, pass/fail status, letter grade before/after `updateMarks()`, and validation errors for out-of-range marks.
- **Exercise 4:** Demonstrates polymorphic `introduce()` and `getRole()` output across `Person`, `Student`, `HonorsStudent`, and `Faculty` instances.
- **Exercise 5:** Registers courses, evaluates `IGradable` student records, and executes `IStudentService` queries (`getAll`, `getById`, `getByDepartment`, `add`).
- **Exercise 6:** Prints all 5 students in a formatted table, lists top scorers (`>= 85`), groups by department, and reports the class average (`83.20`).

## 11. Sample Data / Contracts
Consistent student dataset used across all exercises:

| ID | Name | Department | Email | Marks |
|---|---|---|---|---|
| 101 | Aarav Sharma | Computer Science | aarav.sharma@college.edu | 88.5 |
| 102 | Priya Nair | Electronics | priya.nair@college.edu | 92.0 |
| 103 | Rohan Verma | Information Technology | rohan.verma@college.edu | 76.0 |
| 104 | Ananya Iyer | Data Science | ananya.iyer@college.edu | 95.5 |
| 105 | Karthik Reddy | Mechanical | karthik.reddy@college.edu | 64.0 |

Core interface contract (`Exercise-5`):
```ts
export interface IStudent {
  readonly id: number;
  name: string;
  department: string;
  email: string;
  marks: number;
  scholarshipAmount?: number;
}
```

## 12. Screenshots
> Add screenshots of your terminal outputs here after running each exercise locally:
- `screenshots/exercise-1-tsc-verify.png` — Output of `tsc -v` and `hello.ts`
- `screenshots/exercise-3-student-class.png` — `Student` class execution
- `screenshots/exercise-6-console-table.png` — Formatted console table & analytics summary

## 13. What I Learned
- How strict TypeScript compiler checks catch type mismatches, unsafe `unknown` usage, and accidental property mutations before runtime.
- How to structure modular TypeScript projects with `tsconfig.json` and npm build scripts.
- When to use `private` vs `readonly` vs `protected` modifiers in OOP designs.
- How inheritance (`extends`/`super()`) and interfaces (`implements`) complement each other for maintainable, polymorphic code.
- How to transform and summarize typed object arrays cleanly with `map`, `filter`, and `reduce`.
