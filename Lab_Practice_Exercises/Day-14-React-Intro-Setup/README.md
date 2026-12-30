# Day 14 — Introduction to React and Project Setup

## 1. Day & Topic
- **Day:** 14
- **Module:** Frontend Development — React
- **Topic:** Introduction to React and Project Setup

## 2. Objective
Set up a modern React development environment using Node.js, npm, and Vite; understand the anatomy of a Vite-powered React project; and build your first custom `Welcome` component displaying formatted student information.

## 3. Concepts Covered
- What React is: declarative, component-based UI library with Virtual DOM
- Installing and verifying Node.js (LTS) and npm across operating systems
- Scaffolding modern React applications with Vite (`npm create vite@latest`)
- Why Vite replaces deprecated Create React App (CRA)
- Project structure: `package.json`, `vite.config.js`, `index.html`, `public/`, `src/`, `main.jsx`, `App.jsx`
- React boot flow from HTML entry point to rendered DOM
- Creating and rendering a functional React component with JSX

## 4. Exercises List
| Exercise | Title | Deliverable |
| --- | --- | --- |
| [Exercise-1](exercises/Exercise-1/EXPLANATION.md) | Install Node.js and npm | Cross-platform install guide, `verify-env.ps1`, `verify-env.sh`, troubleshooting |
| [Exercise-2](exercises/Exercise-2/EXPLANATION.md) | Create a React Application using Vite | Complete runnable `student-react-app` Vite project + CRA vs Vite comparison |
| [Exercise-3](exercises/Exercise-3/EXPLANATION.md) | Understand Project Structure | Annotated `project-structure-guide.md` with Mermaid boot diagram & annotated copies |
| [Exercise-4](exercises/Exercise-4/EXPLANATION.md) | Create a `Welcome` Component | Complete runnable Vite React app rendering a styled student `Welcome` card |

## 5. Problem Statements
1. **Exercise 1:** Install Node.js (LTS) and npm, verify installed versions, and resolve common PATH/nvm issues using automated verification scripts.
2. **Exercise 2:** Scaffold a React application named `student-react-app` using Vite, configure scripts and dependencies, and compare Vite with the deprecated Create React App setup.
3. **Exercise 3:** Study and document the purpose of `package.json`, `src/`, `public/`, `index.html`, `main.jsx`, and `App.jsx`, including how the browser boots the React app.
4. **Exercise 4:** Build a functional `Welcome` component displaying a student's name, ID, department, email, marks, status badge, and current date inside a styled Vite React application.

## 6. Technologies & Dependencies
- **Node.js:** v18.x or v20.x LTS (recommended v20+)
- **npm:** v9.x or v10.x
- **React:** `18.3.1`
- **ReactDOM:** `18.3.1`
- **Vite:** `5.4.10`
- **@vitejs/plugin-react:** `4.3.2`
- **CSS3:** Custom responsive styling with CSS variables

## 7. Solution Explanation
- **Exercise 1** provides OS-specific installation instructions (Windows winget/installer, macOS Homebrew/nvm, Linux apt/nvm), executable environment verification scripts for PowerShell and Bash, expected CLI outputs, and a troubleshooting matrix for common PATH and version manager errors.
- **Exercise 2** implements `student-react-app` using Vite's lightweight ES-module dev server and React 18's `createRoot` API, paired with a structured comparison against Create React App (`CRA-vs-Vite.md`).
- **Exercise 3** breaks down the exact React boot sequence using a Mermaid diagram (`index.html` → `main.jsx` → `App.jsx` → DOM) alongside heavily annotated reference copies of each key file.
- **Exercise 4** builds a polished `Welcome` component (`Welcome.jsx`) that renders Aarav Sharma's profile card (`CS2024001`), dynamically computes a status badge from marks, and formats the current date with `Intl.DateTimeFormat`.

## 8. Important Files
```text
Day-14-React-Intro-Setup/
├── README.md
└── exercises/
    ├── Exercise-1/
    │   ├── EXPLANATION.md
    │   ├── INSTALL-GUIDE.md
    │   ├── verify-env.ps1
    │   └── verify-env.sh
    ├── Exercise-2/
    │   ├── CRA-vs-Vite.md
    │   ├── EXPLANATION.md
    │   └── student-react-app/
    │       ├── index.html
    │       ├── package.json
    │       ├── vite.config.js
    │       └── src/
    │           ├── App.jsx
    │           ├── index.css
    │           └── main.jsx
    ├── Exercise-3/
    │   ├── EXPLANATION.md
    │   ├── project-structure-guide.md
    │   └── annotated-examples/
    │       ├── App.annotated.jsx
    │       ├── index.annotated.html
    │       ├── main.annotated.jsx
    │       ├── package.annotated.json
    │       └── vite.config.annotated.js
    └── Exercise-4/
        ├── EXPLANATION.md
        ├── index.html
        ├── package.json
        ├── vite.config.js
        └── src/
            ├── App.jsx
            ├── index.css
            ├── main.jsx
            └── components/
                └── Welcome.jsx
```

## 9. Steps to Run
### Exercise 1 (Environment Verification)
```powershell
# Windows (PowerShell)
cd Day-14-React-Intro-Setup/exercises/Exercise-1
.\verify-env.ps1
```
```bash
# macOS / Linux (Bash)
cd Day-14-React-Intro-Setup/exercises/Exercise-1
chmod +x verify-env.sh && ./verify-env.sh
```

### Exercise 2 (`student-react-app`)
```bash
cd Day-14-React-Intro-Setup/exercises/Exercise-2/student-react-app
npm install
npm run dev
```

### Exercise 4 (`Welcome` Component)
```bash
cd Day-14-React-Intro-Setup/exercises/Exercise-4
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## 10. Expected Output
- **Exercise 1:** Node.js (`v20.x.x`), npm (`10.x.x`), and `npx` version checks pass with green `[OK]` status.
- **Exercise 2:** Clean Vite + React landing page displaying environment readiness info and an interactive starter card.
- **Exercise 3:** Readable markdown guide with a Mermaid boot-flow diagram and line-by-line annotated configuration/source files.
- **Exercise 4:** Responsive student welcome card displaying **Aarav Sharma**, ID `CS2024001`, Department `Computer Science`, Email `aarav.sharma@college.edu`, Marks `88.5 / 100`, Status Badge `Active • Distinction`, and the current formatted date.

## 11. Sample API / Props Data Contracts
### `Welcome` Component Student Data Contract (Exercise 4)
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

## 12. Screenshots
> Add screenshots of your local runs here after launching each exercise:
> - `verify-env` terminal verification output (Exercise 1)
> - `student-react-app` running at `localhost:5173` (Exercise 2)
> - `Welcome` student profile card in desktop & mobile viewports (Exercise 4)

## 13. What I Learned
- How Node.js and npm power the modern frontend toolchain and package management.
- Why Vite's native ES module dev server and esbuild pre-bundling outperform Create React App.
- How `index.html`, `src/main.jsx`, and `src/App.jsx` collaborate to mount a React 18 tree via `createRoot`.
- How to write a clean functional React component using JSX expressions, dynamic date formatting, and responsive CSS styling.
