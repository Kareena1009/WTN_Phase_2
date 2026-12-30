# Day 27: Nested Components and Component Communication

## 1. Day Number and Topic Name
**Day 27 — Nested Components and Component Communication**

## 2. Objective of the Day
Compose parent-child component hierarchies and pass data cleanly using `@Input()` and `@Output()` + `EventEmitter`.

## 3. Concepts Covered
- Nested standalone components (`ParentComponent` → `ChildComponent`)
- Parent-to-child data flow with `@Input()`
- Child-to-parent event emission with `@Output()` and `EventEmitter`
- Reusable `StudentCardComponent` rendered in a grid

## 4. Exercises Included
- **Exercise 1**: `ParentComponent` and `ChildComponent` (`exercises/Exercise-1`)
- **Exercise 2**: `@Input()` binding (`exercises/Exercise-2`)
- **Exercise 3**: `@Output()` and `EventEmitter` (`exercises/Exercise-3`)
- **Exercise 4**: Reusable `StudentCard` component (`exercises/Exercise-4`)
- **Exercise 5**: Multiple student cards in parent (`exercises/Exercise-5`)

## 5. Problem Statements
Implement nested components, `@Input()`/`@Output()` communication, and a reusable `StudentCard` grid.

## 6. Technologies and Dependencies Used
- Angular 18.2.0, TypeScript 5.5+

## 7. Explanation of the Solution
Parents pass immutable student objects down via `[student]`, and children emit selection events back up via `(selectStudent)`.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-5/src/app/student-card.component.ts` — Reusable card with `@Input()` & `@Output()`
- `exercises/Exercise-5/src/app/app.component.ts` — Parent grid managing selection state

## 9. Steps to Run
```bash
cd exercises/Exercise-5   # or Exercise-1..4
npm install && npm start
```

## 10. Expected Output
Clicking any of the 5 student cards highlights it and displays its email & marks in the parent banner.

## 11. Sample Component Contract
`@Input({ required: true }) student: Student` | `@Output() selectStudent: EventEmitter<Student>`

## 12. Screenshots Section
Capture the 5-card grid with one card selected.

## 13. What I Learned
- `@Input()` and `@Output()` enforce clear, predictable component boundaries.
