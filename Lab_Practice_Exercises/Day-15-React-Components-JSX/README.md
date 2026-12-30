# Day 15 — React Components and JSX

## 1. Day & Topic
- **Day:** 15
- **Module:** Frontend Development — React
- **Topic:** React Components and JSX

## 2. Objective
Break a React UI into clean, modular, reusable functional components using JSX syntax; compose layout and feature components inside `App.jsx`; and render collections of student records dynamically using `.map()` with stable `key` props.

## 3. Concepts Covered
- Functional components and single-responsibility design
- JSX syntax rules (`className`, camelCase attributes, single root/Fragments, `{}` expressions)
- Exporting and importing modular components across files
- Component composition (`App` → `Header`, `StudentList`, `StudentDetails`, `StudentCard`, `Footer`)
- Rendering lists with `Array.prototype.map()` and unique `key` props
- Dynamic conditional styling (department color accents & grade pills)
- Computing derived UI metrics (average marks, top score, pass count)

## 4. Exercises List
| Exercise | Title | Deliverable |
| --- | --- | --- |
| [Exercise-1](exercises/Exercise-1/EXPLANATION.md) | Create `Header`, `Footer`, `StudentList`, `StudentDetails` | Modular multi-component Vite React project |
| [Exercise-2](exercises/Exercise-2/EXPLANATION.md) | Display Components inside `App.jsx` | Interactive master-detail portal selecting a student for `StudentDetails` |
| [Exercise-3](exercises/Exercise-3/EXPLANATION.md) | Create Reusable `StudentCard` Component | Styled `StudentCard` with grade pill & department color accent |
| [Exercise-4](exercises/Exercise-4/EXPLANATION.md) | Display 5 Student Records via Composition | Full roster using `.map()`, `key`, summary stats bar & composed cards |

## 5. Problem Statements
1. **Exercise 1:** Create four modular functional components — `Header`, `Footer`, `StudentList`, and `StudentDetails` — backed by realistic student data inside a Vite React project.
2. **Exercise 2:** Compose `Header`, `StudentList`, `StudentDetails`, and `Footer` inside `App.jsx` so users can interactively select any student from the list and inspect their full details.
3. **Exercise 3:** Design a reusable `StudentCard` component that accepts student information and renders a polished card with a grade pill and department-specific color accent.
4. **Exercise 4:** Display all 5 student records using component composition (`Header`, `StatsBar`, `StudentList` rendering `StudentCard` items via `.map()` with `key` props, and `Footer`).

## 6. Technologies & Dependencies
- **React:** `18.3.1`
- **ReactDOM:** `18.3.1`
- **Vite:** `5.4.10`
- **@vitejs/plugin-react:** `4.3.2`
- **CSS3:** Flexbox, CSS Grid, CSS custom properties, responsive breakpoints

## 7. Solution Explanation
- **Exercise 1** establishes clean folder separation (`src/components/` and `src/data/students.js`) with focused `Header`, `StudentList`, `StudentDetails`, and `Footer` components displayed in a clean overview grid.
- **Exercise 2** upgrades the layout into an interactive master-detail workspace where `App.jsx` coordinates the selected student between `StudentList` and `StudentDetails`, highlighting the active row.
- **Exercise 3** introduces a reusable `StudentCard.jsx` component encapsulating initials avatar, grade calculation (`A+`, `A`, `B`, `C`), and department color tokens.
- **Exercise 4** brings everything together with a summary stats bar (total students, average marks, top scorer, distinction count) and renders all 5 students via `.map()` with unique `student.id` keys inside `StudentList`.

## 8. Important Files
```text
Day-15-React-Components-JSX/
├── README.md
└── exercises/
    ├── Exercise-1/   # Header, Footer, StudentList, StudentDetails
    ├── Exercise-2/   # Composed interactive master-detail App.jsx
    ├── Exercise-3/   # Reusable StudentCard component with accents
    └── Exercise-4/   # 5 student records via composition + stats bar
```
Each exercise folder contains `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/data/students.js`, `src/components/`, and `EXPLANATION.md`.

## 9. Steps to Run
Run any exercise using the same commands (replace `Exercise-1` with `Exercise-2`, `Exercise-3`, or `Exercise-4`):
```bash
cd Day-15-React-Components-JSX/exercises/Exercise-1
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

## 10. Expected Output
- **Exercise 1:** Clean page displaying the `Header`, the 5-student `StudentList`, a `StudentDetails` panel for Aarav Sharma, and the `Footer`.
- **Exercise 2:** Clicking any student in `StudentList` immediately highlights them and updates `StudentDetails` inside the composed `App.jsx` workspace.
- **Exercise 3:** Responsive grid showcasing reusable `StudentCard` components with department accent stripes and color-coded grade pills.
- **Exercise 4:** Full Student Roster dashboard featuring a 4-card summary stats bar (`Total: 5`, `Average: 83.2%`, `Top Score: 95.5`, `Distinction: 3`) above 5 composed `StudentCard` items.

## 11. Sample API / Props Data Contracts
### Student Record Shape (`src/data/students.js`)
```json
[
  { "id": "CS2024001", "name": "Aarav Sharma", "department": "Computer Science", "email": "aarav.sharma@college.edu", "marks": 88.5 },
  { "id": "EC2024002", "name": "Priya Nair", "department": "Electronics", "email": "priya.nair@college.edu", "marks": 92.0 },
  { "id": "IT2024003", "name": "Rohan Verma", "department": "Information Technology", "email": "rohan.verma@college.edu", "marks": 76.0 },
  { "id": "DS2024004", "name": "Ananya Iyer", "department": "Data Science", "email": "ananya.iyer@college.edu", "marks": 95.5 },
  { "id": "ME2024005", "name": "Karthik Reddy", "department": "Mechanical", "email": "karthik.reddy@college.edu", "marks": 64.0 }
]
```

## 12. Screenshots
> Add screenshots of your local runs here:
> - Modular `Header` / `StudentList` / `StudentDetails` / `Footer` layout (Exercise 1)
> - Interactive selection updating `StudentDetails` (Exercise 2)
> - Reusable `StudentCard` design with grade pills (Exercise 3)
> - Full 5-student composed dashboard with summary stats (Exercise 4)

## 13. What I Learned
- How to decompose a web page into reusable, cohesive React components.
- Key JSX rules that differ from HTML (`className`, `htmlFor`, self-closing tags, Fragments).
- How to compose parent/child components cleanly in `App.jsx` and pass data down.
- Why unique, stable `key` props are essential when rendering arrays with `.map()`.
