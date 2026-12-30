# Day 19 — React Higher Order Components (HOC) and Render Props

## 1. Day & Topic
- **Day**: 19
- **Topic**: Higher Order Components (HOC) and Render Props
- **Track**: Wipro TalentNext Full-Stack Practice (ReactJS Module)

## 2. Objective
Understand and implement two classic React component-reuse and cross-cutting logic patterns:
1. **Higher Order Components (HOCs)** — wrapping components to inject logging, lifecycle tracking, and shared behavior without modifying the original component.
2. **Render Props** — sharing stateful logic (filtering, async loading, pointer tracking) by delegating rendering through a function prop (`render` or `children`).
3. Evaluate when to choose Normal Components, HOCs, Render Props, or modern Custom Hooks.

## 3. Concepts Covered
- Pure function component enhancers: `withLogger(WrappedComponent)`
- Prop forwarding (`{...props}`) and preserving `displayName` for React DevTools
- Lifecycle tracking in function components with `useEffect` and `useRef`
- Detecting prop changes between renders using shallow key comparison
- Visual log viewer paired with `console.log` / `console.groupCollapsed`
- Render Props pattern (`render={(data) => ...}`) and Function-as-a-Child (`children={(data) => ...}`)
- Driving multiple distinct UI presentations (Table View and Card View) from one stateful provider
- Trade-offs: prop collisions, wrapper hell, readability, unit testing, TypeScript support, and Custom Hooks migration

## 4. Exercises List
| Exercise | Folder | Description |
| --- | --- | --- |
| Exercise 1 | [`exercises/Exercise-1`](exercises/Exercise-1/) | Build reusable `withLogger` HOC with console + visual log panel |
| Exercise 2 | [`exercises/Exercise-2`](exercises/Exercise-2/) | Wrap `StudentList` and `CourseList` with `withLogger` and live mount/unmount toggles |
| Exercise 3 | [`exercises/Exercise-3`](exercises/Exercise-3/) | Reusable Render Props (`StudentFilterProvider`, `DataFetcher`, `MouseTracker`) driving Table & Card views |
| Exercise 4 | [`exercises/Exercise-4`](exercises/Exercise-4/) | Detailed comparison of Normal Components, HOCs, and Render Props with Mermaid diagrams |

## 5. Problem Statements
1. **Exercise 1**: Create a Higher Order Component named `withLogger` that logs component mount, unmount, render count, and prop changes with timestamps while forwarding all props and preserving `displayName`.
2. **Exercise 2**: Use `withLogger` to wrap `StudentList` and `CourseList` side-by-side inside a runnable Vite + React app with live mount/unmount toggles, prop updates, and an interactive log viewer.
3. **Exercise 3**: Create a simple render props example using reusable `StudentFilterProvider`, `DataFetcher`, and `MouseTracker` components supporting both `render` prop and `children` function patterns to drive distinct Table and Card student views.
4. **Exercise 4**: Compare Normal components, Higher Order Components, and Render Props with a comparison matrix, Mermaid diagrams, and concise side-by-side code snippets.

## 6. Technologies & Dependencies
- **React**: `18.3.1`
- **React DOM**: `18.3.1`
- **Vite**: `5.4.10`
- **@vitejs/plugin-react**: `4.3.2`
- **Markdown + Mermaid**: Architectural comparison diagrams (Exercise 4)

## 7. Solution Explanation
- **`withLogger` HOC**: Uses `useRef` to persist render counts and previous props across renders without triggering extra re-renders. Inside `useEffect`, it logs mount and unmount events with ISO/locale timestamps. On subsequent renders, it computes changed keys (ignoring unstable callback identities when configured or explicitly reporting them) and emits structured log objects to both the browser console and an optional `onLog` listener.
- **`StudentList` & `CourseList` Composition**: Each presentational component remains completely unaware of logging. Wrapping them with `withLogger` enables side-by-side lifecycle tracing when users toggle visibility, update search queries, or highlight rows.
- **Render Props Providers**: `StudentFilterProvider` encapsulates search, department filtering, and sorting state, then invokes `render(state)` or `children(state)`. `DataFetcher` simulates async student loading with error/retry controls. `MouseTracker` exposes live cursor coordinates relative to a tracking pad.
- **Pattern Comparison**: Exercise 4 documents structural, DX, testing, and typing trade-offs with clear Mermaid flowcharts showing data flow and composition depth.

## 8. Important Files
- [`exercises/Exercise-1/src/hoc/withLogger.jsx`](exercises/Exercise-1/src/hoc/withLogger.jsx) — Standalone `withLogger` HOC implementation
- [`exercises/Exercise-2/src/App.jsx`](exercises/Exercise-2/src/App.jsx) — Side-by-side `StudentList` and `CourseList` demo
- [`exercises/Exercise-3/src/components/StudentFilterProvider.jsx`](exercises/Exercise-3/src/components/StudentFilterProvider.jsx) — Dual `render` / `children` render-prop provider
- [`exercises/Exercise-3/src/components/DataFetcher.jsx`](exercises/Exercise-3/src/components/DataFetcher.jsx) — Async data fetcher render-prop component
- [`exercises/Exercise-3/src/components/MouseTracker.jsx`](exercises/Exercise-3/src/components/MouseTracker.jsx) — Interactive pointer-coordinate render-prop box
- [`exercises/Exercise-4/pattern-comparison.md`](exercises/Exercise-4/pattern-comparison.md) — Normal vs HOC vs Render Props comparison

## 9. Steps to Run
For Exercise 1, Exercise 2, or Exercise 3:
```powershell
cd Day-19-React-HOC-Render-Props\exercises\Exercise-1
npm install
npm run dev
```
Repeat with `Exercise-2` or `Exercise-3`. Open the Vite URL shown in the terminal (default `http://localhost:5173`).

For Exercise 4:
Open `exercises/Exercise-4/pattern-comparison.md` in VS Code Markdown Preview or GitHub to render the Mermaid diagrams.

## 10. Expected Output
- **Exercise 1**: Interactive `GreetingCard` wrapped in `withLogger` showing live `[MOUNT]`, `[RENDER]`, `[PROPS_CHANGE]`, and `[UNMOUNT]` entries in both DevTools Console and the on-screen Log Panel.
- **Exercise 2**: Two side-by-side panels (`StudentList` with 5 students, `CourseList` with 5 courses), individual mount/unmount buttons, search/filter controls that trigger prop changes, and a filterable lifecycle log stream.
- **Exercise 3**: Toggle between Student Table View and Card View powered by `StudentFilterProvider`, reload async data via `DataFetcher` (including simulated error state), and move cursor inside `MouseTracker` to inspect live `(x, y)` coordinates.
- **Exercise 4**: Formatted Markdown comparison document with matrix, Mermaid diagrams, and side-by-side code snippets.

## 11. Sample API Requests & Responses
Day 19 focuses purely on client-side React composition patterns; no live backend API is required. `DataFetcher` simulates an asynchronous student API response matching the Spring Boot schema used in Day 22:

```json
GET /api/students (Simulated in Exercise 3)
[
  { "id": 1, "name": "Aarav Sharma", "department": "Computer Science", "email": "aarav.sharma@college.edu", "marks": 88.5 },
  { "id": 2, "name": "Priya Nair", "department": "Electronics", "email": "priya.nair@college.edu", "marks": 92.0 },
  { "id": 3, "name": "Rohan Verma", "department": "Information Technology", "email": "rohan.verma@college.edu", "marks": 76.0 },
  { "id": 4, "name": "Ananya Iyer", "department": "Data Science", "email": "ananya.iyer@college.edu", "marks": 95.5 },
  { "id": 5, "name": "Karthik Reddy", "department": "Mechanical", "email": "karthik.reddy@college.edu", "marks": 64.0 }
]
```

## 12. Screenshots
> Add screenshots under `screenshots/` when submitting your repository:
- `screenshots/ex1-with-logger-panel.png` — `withLogger` console & UI log entries
- `screenshots/ex2-student-course-side-by-side.png` — Wrapped `StudentList` and `CourseList` toggles
- `screenshots/ex3-render-props-views.png` — Table View, Card View, and `MouseTracker`

## 13. What I Learned
- How to write clean, reusable HOCs that forward props safely and preserve `displayName` for debugging.
- Why `useRef` is essential for render counters and previous-prop tracking without causing infinite re-render loops.
- How React 18 `StrictMode` intentionally double-invokes mount/effect cycles in development to surface side-effect bugs.
- How Render Props decouple stateful behavior from visual presentation using function props.
- When to prefer Custom Hooks over HOCs and Render Props in modern React codebases.
