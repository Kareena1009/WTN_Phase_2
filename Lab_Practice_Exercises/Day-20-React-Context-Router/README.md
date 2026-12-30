# Day 20 — React Context API and React Router

## 1. Day & Topic
- **Day**: 20
- **Topic**: Context API and React Router v6
- **Track**: Wipro TalentNext Full-Stack Practice (ReactJS Module)

## 2. Objective
Build multi-page React applications using **React Router v6** for client-side navigation and the **React Context API** for shared global state (students, theme, and authentication) — culminating in a protected Student Dashboard app.

## 3. Concepts Covered
- Multi-page SPA architecture: Home, Students, Courses, About, Login, Dashboard
- React Router v6: `BrowserRouter`, `Routes`, `Route`, `NavLink` (active styling), `Navigate`, `useLocation`, `useNavigate`, 404 fallback (`path="*"`)
- Eliminating prop drilling with `createContext`, `Provider`, and custom consumer hooks (`useStudents`, `useTheme`, `useAuth`)
- Persisting authentication state & theme preference in `localStorage`
- Protecting private routes with a `<ProtectedRoute>` wrapper preserving intended route via `state={{ from: location }}`

## 4. Exercises List
| Exercise | Folder | Description |
| --- | --- | --- |
| Exercise 1 | [`exercises/Exercise-1`](exercises/Exercise-1/) | Multi-page Student Portal (Home, Students, Courses, About) with styled pages |
| Exercise 2 | [`exercises/Exercise-2`](exercises/Exercise-2/) | Client-side navigation with React Router v6 (`NavLink` active states + 404 route) |
| Exercise 3 | [`exercises/Exercise-3`](exercises/Exercise-3/) | `StudentContext` and `ThemeContext` sharing state across Header, Stats, List, and Form |
| Exercise 4 | [`exercises/Exercise-4`](exercises/Exercise-4/) | `AuthContext` (`login`, `logout`, `user`, `isAuthenticated`) persisted in `localStorage` |
| Exercise 5 | [`exercises/Exercise-5`](exercises/Exercise-5/) | Complete Student Portal combining Context API, React Router, Login, and Protected Dashboard |

## 5. Problem Statements
1. **Exercise 1**: Create an application with pages: Home, Students, Courses, and About with realistic student/course data and clean styling.
2. **Exercise 2**: Implement navigation using React Router (`BrowserRouter`, `Routes`, `Route`, `NavLink` with active styling, and a 404 NotFound fallback route).
3. **Exercise 3**: Implement Context API (`StudentContext` and `ThemeContext`) sharing student list and theme state across header, student list, and dashboard without prop drilling.
4. **Exercise 4**: Create a user authentication context (`AuthContext` with `login`, `logout`, `user`, `isAuthenticated`, persisted in `localStorage`, with demo credentials displayed on the Login page).
5. **Exercise 5**: Implement protected routes for the Student Dashboard (`ProtectedRoute` redirecting unauthenticated users to `/login` while preserving intended location via `useLocation` + `state.from`) in a complete runnable Vite React app.

## 6. Technologies & Dependencies
- **React**: `18.3.1`
- **React DOM**: `18.3.1`
- **React Router DOM**: `6.27.0`
- **Vite**: `5.4.10`
- **@vitejs/plugin-react**: `4.3.2`

## 7. Solution Explanation
- **Exercises 1 → 2** trace the progression from manual state-based page switching to URL-driven React Router v6 navigation with active `NavLink` styles and wildcard 404 handling.
- **Exercise 3** introduces `StudentContext` (shared student CRUD helpers) and `ThemeContext` (light/dark toggle persisted in `localStorage`) consumed by sibling components at different nesting levels.
- **Exercise 4** implements `AuthContext` simulating credential verification against demo accounts and synchronizing the active session object with `localStorage`.
- **Exercise 5** unifies all three contexts with React Router v6 and `<ProtectedRoute>`. When an unauthenticated visitor hits `/dashboard`, they are redirected to `/login` with `state={{ from: location }}`; after login, they are navigated straight back to `/dashboard`.

## 8. Important Files
- [`exercises/Exercise-2/src/components/Navbar.jsx`](exercises/Exercise-2/src/components/Navbar.jsx) — Active `NavLink` navigation bar
- [`exercises/Exercise-3/src/context/StudentContext.jsx`](exercises/Exercise-3/src/context/StudentContext.jsx) — Global student state context
- [`exercises/Exercise-3/src/context/ThemeContext.jsx`](exercises/Exercise-3/src/context/ThemeContext.jsx) — Light/Dark theme context
- [`exercises/Exercise-4/src/context/AuthContext.jsx`](exercises/Exercise-4/src/context/AuthContext.jsx) — Authentication context with `localStorage` persistence
- [`exercises/Exercise-5/src/components/ProtectedRoute.jsx`](exercises/Exercise-5/src/components/ProtectedRoute.jsx) — Route guard preserving intended path
- [`exercises/Exercise-5/src/pages/Dashboard.jsx`](exercises/Exercise-5/src/pages/Dashboard.jsx) — Protected student analytics dashboard

## 9. Steps to Run
Navigate to any exercise folder (recommended full app: `Exercise-5`):
```powershell
cd Day-20-React-Context-Router\exercises\Exercise-5
npm install
npm run dev
```
Open `http://localhost:5180` (or the Vite URL printed in the terminal).

Demo login credentials (Exercises 4 & 5):
- **Admin**: `admin@college.edu` / `admin123`
- **Student**: `aarav.sharma@college.edu` / `student123`

## 10. Expected Output
- **Exercises 1 & 2**: Smooth navigation across Home, Students, Courses, About; invalid URLs like `/unknown` render the styled 404 NotFound page.
- **Exercise 3**: Adding a student updates Header count, Summary Stats, and Student List instantly without passing props; toggling theme flips the whole UI between light and dark palettes.
- **Exercise 4**: Logging in persists user session across browser refreshes; clicking Logout clears `localStorage`.
- **Exercise 5**: Navigating to `/dashboard` while signed out redirects to `/login` with an explanatory banner; signing in sends you straight back to `/dashboard` displaying KPI metrics, student management table, and active user info.

## 11. Sample API Requests & Responses
No live backend is required for Day 20; authentication and student records use realistic local fixtures structured to match the Day 22 REST API contract:

```json
{
  "user": {
    "name": "Admin Coordinator",
    "email": "admin@college.edu",
    "role": "ADMIN"
  },
  "students": [
    { "id": 1, "name": "Aarav Sharma", "department": "Computer Science", "email": "aarav.sharma@college.edu", "marks": 88.5 }
  ]
}
```

## 12. Screenshots
> Save screenshots under `screenshots/`:
- `screenshots/ex2-router-404.png` — React Router active NavLink & 404 fallback
- `screenshots/ex3-context-dark-theme.png` — `ThemeContext` + `StudentContext` synchronized UI
- `screenshots/ex5-protected-dashboard.png` — Redirect to `/login` and authenticated Dashboard

## 13. What I Learned
- Why URL-based routing (`react-router-dom` v6) beats manual conditional rendering for bookmarking, history, and 404 handling.
- How to structure reusable Context Providers with custom hooks that throw descriptive errors when consumed outside their Provider.
- How to persist auth and theme state cleanly using `localStorage` with defensive JSON parsing.
- How `<ProtectedRoute>` works with `useLocation`, `Navigate`, and `replace` so back-button history stays clean.
