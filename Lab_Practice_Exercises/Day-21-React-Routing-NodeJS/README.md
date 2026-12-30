# Day 21: Routing Transitions and NodeJS

## 1. Day Number and Topic Name
**Day 21 — Routing Transitions and NodeJS**

## 2. Objective of the Day
Implement nested and dynamic React Router routes with smooth CSS transitions, and understand core Node.js runtime fundamentals including HTTP servers, modules, Buffers, Streams, and File System APIs.

## 3. Concepts Covered
- Nested routing (`<Outlet />`) and CSS route fade transitions
- Dynamic route params (`/students/:id` + `useParams()`)
- Programmatic navigation (`useNavigate()`)
- Node.js `http` server, CommonJS modules, npm, Buffers, Streams, `fs/promises`, and JSON APIs

## 4. Exercises Included
- **Exercise 1**: Nested routing (`exercises/Exercise-1`)
- **Exercise 2**: Dynamic routing using student ID (`exercises/Exercise-2`)
- **Exercise 3**: Navigation between pages (`exercises/Exercise-3`)
- **Exercise 4**: Basic Node.js `http` server (`exercises/Exercise-4`)
- **Exercise 5**: Node modules, npm, Buffers, Streams, File System (`exercises/Exercise-5`)
- **Exercise 6**: Node.js Student JSON server (`exercises/Exercise-6`)

## 5. Problem Statements
- **Exercise 1–3**: Implement nested routing, dynamic `:id` routing, and programmatic navigation in React.
- **Exercise 4–6**: Build Node.js HTTP servers and explore core Node.js modules.

## 6. Technologies and Dependencies Used
- React 18.3.1, `react-router-dom` 6.27.0, Vite 5.4.10
- Node.js v24+ (built-in `http`, `fs`, `fs/promises`, `path`, `Buffer`, `stream`)

## 7. Explanation of the Solution
Exercises 1–3 complete advanced React Router patterns; Exercises 4–6 demonstrate Node.js server-side JavaScript without external frameworks.

## 8. Important Code Files and Their Purpose
- `exercises/Exercise-1/src/App.jsx` — Nested `<Outlet />` routes
- `exercises/Exercise-2/src/App.jsx` — Dynamic `:id` detail view
- `exercises/Exercise-4/server.js` — Basic Node.js HTTP server (`:3000`)
- `exercises/Exercise-5/` — Core Node.js demos
- `exercises/Exercise-6/student-json-server.js` — JSON REST server (`:3001`)

## 9. Steps to Run
React exercises: `npm install && npm run dev`
Node.js exercises: `node server.js`, `npm run modules`, `node student-json-server.js`

## 10. Expected Output
React routes transition smoothly; Node.js servers respond with HTML/text on `:3000` and JSON on `:3001`.

## 11. Sample API Requests and Responses
`GET http://localhost:3001/api/students/1` → `{"studentId":1,"studentName":"Aarav Sharma",...}`

## 12. Screenshots Section
Capture `/students/1` dynamic route and JSON response from `localhost:3001/api/students`.

## 13. What I Learned
- `Outlet` enables shared sub-layouts for nested routes, while Node.js streams process large files in memory-efficient chunks.
