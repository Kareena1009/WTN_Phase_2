# Day 17: React Events, Refs and Lifecycle

## 1. Day Number and Topic Name
**Day 17 — React Events, Refs and Lifecycle**

## 2. Objective of the Day
Handle DOM/user events, interact directly with DOM nodes via `useRef`, understand class component lifecycle methods, and replicate them cleanly using `useEffect`.

## 3. Concepts Covered
- Synthetic events (`onClick`, `onChange`, `onSubmit`)
- `useRef` for focus, reading values, and DOM measurement
- Class lifecycle (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`)
- Functional `useEffect` with dependency arrays and cleanup functions

## 4. Exercises Included
- **Exercise 1**: `onClick`, `onChange`, `onSubmit` event logger (`exercises/Exercise-1`)
- **Exercise 2**: `useRef` DOM & input manipulation (`exercises/Exercise-2`)
- **Exercise 3**: Class component lifecycle methods (`exercises/Exercise-3`)
- **Exercise 4**: Equivalent `useEffect` implementation (`exercises/Exercise-4`)

## 5. Problem Statements
- **Exercise 1**: Build an app with `onClick`, `onChange`, `onSubmit`.
- **Exercise 2**: Use `useRef` to focus, read values, and access DOM elements.
- **Exercise 3**: Demonstrate `componentDidMount()`, `componentDidUpdate()`, and `componentWillUnmount()`.
- **Exercise 4**: Implement equivalent behavior using `useEffect`.

## 6. Technologies and Dependencies Used
- React 18.3.1, Vite 5.4.10

## 7. Explanation of the Solution
Exercises 1–2 cover interactive events and uncontrolled DOM references; Exercises 3–4 contrast class-based lifecycle hooks with declarative `useEffect` hooks and cleanup callbacks.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/App.jsx` — Event logger
- `exercises/Exercise-2/src/App.jsx` — `useRef` demo
- `exercises/Exercise-3/src/components/StudentTrackerClass.jsx` — Class lifecycle demo
- `exercises/Exercise-4/src/App.jsx` — `useEffect` equivalent

## 9. Steps to Run the Application
```bash
cd exercises/Exercise-1   # or Exercise-2, Exercise-3, Exercise-4
npm install && npm run dev
```

## 10. Expected Output
Live event logs, DOM measurements, and real-time mount/update/unmount lifecycle logs in the UI.

## 11. Sample API / Props Data
`StudentTrackerClass` and `StudentTrackerEffect` accept `{ studentName: string, onLog: (msg: string) => void }`.

## 12. Screenshots Section
Capture lifecycle log panels before and after unmounting.

## 13. What I Learned
- Returning a cleanup function from `useEffect` prevents timer/subscription memory leaks when components unmount.
