# Exercise 2 — Create a React Application using Vite

## Implementation Explanation
This exercise scaffolds a runnable React 18 application named **`student-react-app`** using **Vite 5.4.10** and `@vitejs/plugin-react`. It includes:

- **`student-react-app/`**: Complete runnable Vite project with `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, and `src/index.css`.
- **`CRA-vs-Vite.md`**: Detailed comparison explaining why Vite replaces the deprecated Create React App (`react-scripts`) workflow.

The starter `App.jsx` displays the active React version (`React.version`), build tool metadata, and an interactive button to verify Hot Module Replacement (HMR) works cleanly.

## Sample Input & Output

- **Command Input:** Clicking the **Test HMR Counter** button 3 times.
- **Expected UI Output:**
  - Badge: `DAY 14 • EXERCISE 2`
  - Heading: `student-react-app`
  - Metadata grid: `React: 18.3.1`, `Build Tool: Vite 5.4.10`, `Entry Point: src/main.jsx`
  - Button text updates dynamically: `Test HMR Counter: 0` → `Test HMR Counter: 3`

## How to Run
```bash
cd Day-14-React-Intro-Setup/exercises/Exercise-2/student-react-app
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

To create an optimized production bundle:
```bash
npm run build
npm run preview
```
