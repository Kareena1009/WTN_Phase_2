# Exercise 3 — Create Reusable `StudentCard` Component

## Implementation Explanation
This exercise builds a polished, reusable **`StudentCard.jsx`** component styled with dynamic CSS custom properties (`--card-accent`):
- Maps each department (`Computer Science`, `Electronics`, `Information Technology`, `Data Science`, `Mechanical`) to a distinct accent color.
- Derives student initials for the avatar badge.
- Computes a color-coded grade pill (`Grade A+`, `A`, `B`, `C`, `D`) directly from `student.marks`.
- Renders a subtle progress bar tied to the department's accent color.

`App.jsx` reuses `<StudentCard />` three times with different student objects to demonstrate zero-duplication UI reuse.

## Sample Input & Output
- **Input:** Three student objects (`Aarav Sharma`, `Priya Nair`, `Ananya Iyer`).
- **Output:** Three responsive cards with Indigo (`CS`), Cyan (`EC`), and Violet (`DS`) top accent bars and grade pills `Grade A`, `Grade A+`, and `Grade A+`.

## How to Run
```bash
cd Day-15-React-Components-JSX/exercises/Exercise-3
npm install
npm run dev
```
Open `http://localhost:5173`.
