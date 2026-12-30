# Exercise 1 — Multi-Page Application (Home, Students, Courses, About)

## Objective
Create a cleanly styled React application with four dedicated page components (`Home`, `Students`, `Courses`, and `About`) backed by realistic student and course fixtures.

## Implementation Explanation
- Each view lives in its own component inside `src/pages/`.
- `src/App.jsx` renders the top navigation bar and switches between pages via `activePage` state.
- Demonstrates the limitation of state-only navigation (the browser URL does not change and pages cannot be bookmarked), setting up React Router in Exercise 2.

## Sample Output
- **Home**: KPI cards showing `5` Students, `5` Courses, and `83.2%` Average Marks.
- **Students**: Full table with Aarav Sharma, Priya Nair, Rohan Verma, Ananya Iyer, Karthik Reddy.
- **Courses**: Card grid of 5 engineering courses.
- **About**: Portal overview and progression note to Exercise 2.

## How to Run
```powershell
cd Day-20-React-Context-Router\exercises\Exercise-1
npm install
npm run dev
```
Open `http://localhost:5176`.
