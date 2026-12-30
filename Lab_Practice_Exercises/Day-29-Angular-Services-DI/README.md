# Day 29: Angular Services and Dependency Injection

## 1. Day Number and Topic Name
**Day 29 — Angular Services and Dependency Injection**

## 2. Objective of the Day
Separate business/data logic from UI components using `@Injectable` services and Angular's Dependency Injection system.

## 3. Concepts Covered
- `@Injectable({ providedIn: 'root' })`
- Moving data out of components into services
- Constructor DI & `inject()` function
- Full in-memory CRUD service methods (`getStudents`, `getStudentById`, `addStudent`, `updateStudent`, `deleteStudent`)
- Hierarchical Injector architecture

## 4. Exercises Included
- **Exercise 1**: Create `StudentService` (`exercises/Exercise-1`)
- **Exercise 2**: Move student data to `StudentService` (`exercises/Exercise-2`)
- **Exercise 3**: Inject `StudentService` (`exercises/Exercise-3`)
- **Exercise 4**: Full CRUD methods in `StudentService` (`exercises/Exercise-4`)
- **Exercise 5**: Dependency Injection guide (`exercises/Exercise-5`)

## 5. Problem Statements
Create and inject `StudentService`, implement 5 CRUD methods, and understand Angular Dependency Injection.

## 6. Technologies and Dependencies Used
- Angular 18.2.0, `@angular/forms`, TypeScript 5.5+

## 7. Explanation of the Solution
`StudentService` encapsulates the student array and exposes typed CRUD methods; `AppComponent` injects it via `inject(StudentService)` and delegates all state mutations.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-4/src/app/student.service.ts` — Full CRUD service
- `exercises/Exercise-4/src/app/app.component.ts` — UI wired to service methods
- `exercises/Exercise-5/dependency-injection-guide.md` — Injector hierarchy guide

## 9. Steps to Run
```bash
cd exercises/Exercise-4
npm install && npm start
```

## 10. Expected Output
Interactive CRUD table supporting Add, Edit, and Delete operations on port `4200`.

## 11. Sample Service Methods
`getStudents()`, `getStudentById(id)`, `addStudent(s)`, `updateStudent(s)`, `deleteStudent(id)`

## 12. Screenshots Section
Capture CRUD table after adding and editing a student.

## 13. What I Learned
- Services keep components thin and make switching from in-memory arrays to `HttpClient` effortless.
