# Exercise 4 — Display 5 Student Records Using Component Composition

## Implementation Explanation
This exercise brings together all Day 15 concepts into a cohesive Student Cohort Dashboard:
- `App.jsx` composes `Header`, `StatsBar`, `StudentList`, and `Footer`.
- `StatsBar.jsx` derives cohort metrics dynamically (`Total Students`, `Average Marks`, `Top Performer`, `Distinction Count`).
- `StudentList.jsx` iterates over all 5 student records using `.map()` with `key={student.id}` and renders reusable `<StudentCard />` components.

## Sample Input & Output
- **Input:** Array of 5 student objects (`88.5`, `92.0`, `76.0`, `95.5`, `64.0`).
- **Output:**
  - **Stats Bar:** Total `5`, Average `83.2%`, Top Performer `95.5% (Ananya Iyer)`, Distinction (85%+) `3`.
  - **Card Grid:** 5 color-accented `StudentCard` components arranged responsively across desktop, tablet, and mobile screens.

## How to Run
```bash
cd Day-15-React-Components-JSX/exercises/Exercise-4
npm install
npm run dev
```
Open `http://localhost:5173`.
