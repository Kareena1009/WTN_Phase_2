# Exercise 2 — Display Components inside `App.jsx`

## Implementation Explanation
`App.jsx` acts as the composition root uniting four child components:
- `Header`
- `StudentList` (receives `students`, `selectedId`, and `onSelect` callback)
- `StudentDetails` (receives the currently selected `student` object)
- `Footer`

Clicking any student button inside `StudentList` notifies `App.jsx` via `onSelect(student.id)`. `App.jsx` looks up the matching record and passes it down into `StudentDetails`, creating a smooth master-detail layout.

## Sample Input & Output
- **Input:** Click **Ananya Iyer (`DS2024004`)** in the left panel.
- **Output:** The row receives active blue border/highlight, and `StudentDetails` updates immediately to display **Ananya Iyer**, `Data Science`, `ananya.iyer@college.edu`, `95.5 / 100`, grade pill **Outstanding (A+)**, and progress bar filled to `95.5%`.

## How to Run
```bash
cd Day-15-React-Components-JSX/exercises/Exercise-2
npm install
npm run dev
```
Open `http://localhost:5173`.
