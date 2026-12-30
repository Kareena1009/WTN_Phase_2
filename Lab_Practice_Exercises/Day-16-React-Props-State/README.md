# Day 16: React Props and State

## 1. Day Number and Topic Name
**Day 16 — React Props and State**

## 2. Objective of the Day
Understand unidirectional data flow via React `props` and interactive UI state management using `useState`.

## 3. Concepts Covered
- Passing & destructuring `props`
- `useState` hook and functional state updates
- Derived state calculations (total, average, Pass/Fail)
- Live search & dropdown filtering with controlled inputs

## 4. Exercises Included
- **Exercise 1**: `StudentCard` component using props (`exercises/Exercise-1`)
- **Exercise 2**: Counter application using `useState` (`exercises/Exercise-2`)
- **Exercise 3**: Marks calculator (`exercises/Exercise-3`)
- **Exercise 4**: Student search application using state (`exercises/Exercise-4`)

## 5. Problem Statements
- **Exercise 1**: Pass Student ID, Name, Department, and Marks as props to `StudentCard`.
- **Exercise 2**: Build a counter with `useState`.
- **Exercise 3**: Enter marks, calculate total & average, and display Pass or Fail.
- **Exercise 4**: Build a student search application using state.

## 6. Technologies and Dependencies Used
- React 18.3.1, Vite 5.4.10

## 7. Explanation of the Solution
Each exercise isolates one state/props pattern: read-only props in Ex 1, numeric state in Ex 2, array state + derived totals in Ex 3, and search/filter state in Ex 4.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/components/StudentCard.jsx` — Reusable props-driven card
- `exercises/Exercise-2/src/App.jsx` — `useState` counter
- `exercises/Exercise-3/src/App.jsx` — Marks calculator
- `exercises/Exercise-4/src/App.jsx` — Live search & department filter

## 9. Steps to Run the Application
```bash
cd exercises/Exercise-1   # or Exercise-2, Exercise-3, Exercise-4
npm install && npm run dev
```

## 10. Expected Output
Vite dev server opens at `http://localhost:5173` displaying interactive student cards, counter, calculator, or searchable table.

## 11. Sample Props Contract
`StudentCard` accepts `{ studentId: number, studentName: string, department: string, marks: number }`.

## 12. Screenshots Section
Capture browser views for each exercise.

## 13. What I Learned
- Props are read-only inputs from parent to child, while `useState` triggers re-renders when component data changes.
