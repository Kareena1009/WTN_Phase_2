# Day 25: Angular Components and Data Binding

## 1. Day Number and Topic Name
**Day 25 — Angular Components and Data Binding**

## 2. Objective of the Day
Master Angular's four data binding mechanisms: interpolation, property binding, event binding, and two-way binding with `[(ngModel)]`, culminating in an interactive Student Profile page.

## 3. Concepts Covered
- Standalone `StudentComponent`
- Interpolation `{{ expression }}`
- Property binding `[property]="expr"`
- Event binding `(event)="handler($event)"`
- Two-way binding `[(ngModel)]` (`FormsModule`)

## 4. Exercises Included
- **Exercise 1**: Create `StudentComponent` (`exercises/Exercise-1`)
- **Exercise 2**: Interpolation (`exercises/Exercise-2`)
- **Exercise 3**: Property binding (`exercises/Exercise-3`)
- **Exercise 4**: Event binding (`exercises/Exercise-4`)
- **Exercise 5**: Two-way binding with `ngModel` (`exercises/Exercise-5`)
- **Exercise 6**: Student Profile page (`exercises/Exercise-6`)

## 5. Problem Statements
Implement `StudentComponent`, all four Angular data binding types, and a complete Student Profile page.

## 6. Technologies and Dependencies Used
- Angular 18.2.0, TypeScript 5.5+, `@angular/forms`

## 7. Explanation of the Solution
Each exercise isolates one binding direction (Component→DOM via `{{}}` and `[]`, DOM→Component via `()`, bidirectional via `[()]`), and Exercise 6 combines them in a live-editable profile.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/app/student.component.ts` — Standalone student card
- `exercises/Exercise-5/src/app/app.component.ts` — `[(ngModel)]` live sync
- `exercises/Exercise-6/src/app/app.component.ts` — Complete Student Profile

## 9. Steps to Run
```bash
cd exercises/Exercise-6   # or Exercise-1..5
npm install && npm start
```

## 10. Expected Output
Interactive Student Profile at `http://localhost:4200` with live marks slider and edit toggle.

## 11. Sample Data
`Aarav Sharma | Computer Science | aarav.sharma@college.edu | 88.5`

## 12. Screenshots Section
Capture Student Profile in view and edit modes.

## 13. What I Learned
- `[(ngModel)]` is syntactic sugar combining `[ngModel]` property binding and `(ngModelChange)` event binding.
