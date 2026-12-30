# Exercise 3 — Render Props Pattern

## Objective
Implement reusable Render Props components (`DataFetcher`, `StudentFilterProvider`, and `MouseTracker`) that share stateful logic across multiple distinct UI representations (Table View & Card View) without duplicating filtering, sorting, or async loading code.

## Implementation Explanation
- [`src/components/DataFetcher.jsx`](src/components/DataFetcher.jsx) — uses the **function-as-a-child** pattern (`<DataFetcher>{({ data, loading, error, reload }) => ...}</DataFetcher>`) to simulate fetching student records with retry support.
- [`src/components/StudentFilterProvider.jsx`](src/components/StudentFilterProvider.jsx) — uses the explicit **`render` prop** pattern (`render={(state) => ...}`) to share search query, department filter, and sorting state with both `StudentTableView` and `StudentCardView`.
- [`src/components/MouseTracker.jsx`](src/components/MouseTracker.jsx) — demonstrates the classic pointer-coordinate render prop example.

## Sample Input & Output
- Filter department to `Data Science` → both Table View and Card View immediately render only **Ananya Iyer (95.5%)**.
- Click **Simulate Fetch Error** → `DataFetcher` renders an error box with a **Retry Request** button.
- Move pointer over the tracker pad → updates `Cursor Position: (214px, 86px)` in real time.

## How to Run
```powershell
cd Day-19-React-HOC-Render-Props\exercises\Exercise-3
npm install
npm run dev
```
Open `http://localhost:5175`.
