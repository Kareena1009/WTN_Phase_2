# Exercise 4 — Create a `Welcome` Component

## Implementation Explanation
This exercise builds a standalone functional React component **`Welcome.jsx`** inside a complete Vite React application.

### Key Concepts Used
- **Component Extraction:** UI for the student welcome card lives in `src/components/Welcome.jsx`, keeping `App.jsx` concise and focused.
- **JSX Expressions:** Student name, ID, department, email, marks, derived initials (`AS`), and formatted current date are rendered dynamically with `{}`.
- **Derived Status Badge:** Helper function `getPerformanceMeta(marks)` assigns a badge color and label (`Distinction`, `First Class`, `Pass`, or `Needs Support`).
- **Date Formatting:** Uses the built-in `Intl.DateTimeFormat('en-IN', ...)` API with no third-party date library required.
- **Accessibility:** Includes `aria-hidden` on the decorative avatar and `role="progressbar"` attributes on the marks progress bar.

## Sample Input & Output

### Sample Input (`studentProfile` object in `App.jsx`)
```json
{
  "id": "CS2024001",
  "name": "Aarav Sharma",
  "department": "Computer Science",
  "email": "aarav.sharma@college.edu",
  "marks": 88.5,
  "semester": "Semester 5",
  "status": "Active"
}
```

### Sample Rendered Output
- Banner greeting: **Welcome to the Student Portal — Aarav Sharma** (`Computer Science • Semester 5`)
- Status pill: **Active • Distinction** (green badge)
- Grid cards: `CS2024001`, `Computer Science`, `aarav.sharma@college.edu`, `88.5 / 100`
- Progress bar filled to `88.5%`
- Footer displaying the current formatted date (e.g., `Wednesday, 30 December 2026`) and `Wipro TalentNext • React Track`.

## How to Run
```bash
cd Day-14-React-Intro-Setup/exercises/Exercise-4
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
