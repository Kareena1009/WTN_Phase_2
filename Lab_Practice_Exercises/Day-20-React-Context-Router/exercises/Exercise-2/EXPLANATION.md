# Exercise 2 — Navigation Using React Router v6

## Objective
Upgrade the multi-page portal to URL-driven client-side routing using `BrowserRouter`, `Routes`, `Route`, `NavLink` (with active styling), and a `404 NotFound` fallback route.

## Implementation Explanation
- [`src/main.jsx`](src/main.jsx) wraps `<App />` in `<BrowserRouter>`.
- [`src/components/Navbar.jsx`](src/components/Navbar.jsx) uses `<NavLink end>` for Home and dynamic `className={({ isActive }) => ...}` for active route highlighting.
- [`src/App.jsx`](src/App.jsx) declares routes for `/`, `/students`, `/courses`, `/about`, and wildcard `*` for `NotFound`.
- [`src/pages/NotFound.jsx`](src/pages/NotFound.jsx) reads `useLocation().pathname` to show which URL failed to match.

## Sample Routes & Output
- `/` → Hero + summary cards
- `/students` → Students table
- `/courses` → Courses grid
- `/about` → App info
- `/non-existent-page` → `404 Page Not Found` displaying `/non-existent-page`

## How to Run
```powershell
cd Day-20-React-Context-Router\exercises\Exercise-2
npm install
npm run dev
```
Open `http://localhost:5177`.
