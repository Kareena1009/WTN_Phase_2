# Exercise 1 — Create `Header`, `Footer`, `StudentList`, `StudentDetails` Components

## Implementation Explanation
This exercise demonstrates modular React architecture by splitting the UI into four focused functional components under `src/components/`:
- **`Header.jsx`**: Displays the page title, subtitle, and module badge.
- **`StudentList.jsx`**: Renders the 5 student records using `.map()` with `key={student.id}`.
- **`StudentDetails.jsx`**: Renders a structured profile card for a single student record (with a safe empty fallback).
- **`Footer.jsx`**: Displays a dynamic copyright year and course label.

Student records are isolated in `src/data/students.js` so UI components stay decoupled from raw data.

## Sample Input & Output
- **Input:** `students` array containing 5 realistic student records (Aarav Sharma, Priya Nair, Rohan Verma, Ananya Iyer, Karthik Reddy).
- **Output:** Two-column responsive layout showing all 5 students in `StudentList` on the left and Aarav Sharma's detailed profile inside `StudentDetails` on the right, framed by `Header` and `Footer`.

## How to Run
```bash
cd Day-15-React-Components-JSX/exercises/Exercise-1
npm install
npm run dev
```
Open `http://localhost:5173`.
