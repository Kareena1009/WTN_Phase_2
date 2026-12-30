# Exercise 2 — Wrapping `StudentList` and `CourseList` with `withLogger`

## Objective
Demonstrate real reuse of the `withLogger` Higher Order Component by wrapping two independent domain components — `StudentList` and `CourseList` — and observing their lifecycle logs side-by-side.

## Implementation Explanation
- [`src/hoc/withLogger.jsx`](src/hoc/withLogger.jsx) — reusable HOC producing `withLogger(StudentList)` and `withLogger(CourseList)`.
- [`src/components/StudentList.jsx`](src/components/StudentList.jsx) — displays the 5 sample students with search filtering and top-performer highlighting (`marks >= 90`).
- [`src/components/CourseList.jsx`](src/components/CourseList.jsx) — displays 5 university courses with search filtering and popular-course highlighting (`enrolled >= 45`).
- [`src/components/LogPanel.jsx`](src/components/LogPanel.jsx) — filterable live log viewer (filter by component and event type).
- [`src/App.jsx`](src/App.jsx) — provides mount/unmount toggles, shared search input, and highlight toggle so reviewers can verify independent unmount/mount and prop diffing.

## Sample Input & Output
1. Type `"Priya"` in the search bar:
   - Both `StudentList` and `CourseList` log `RENDER` and `PROPS_CHANGE` for `searchQuery`.
2. Click **Unmount CourseList**:
   - Only `CourseList` emits `UNMOUNT`; `StudentList` stays mounted.
3. Click **Highlight Top: ON**:
   - Only `StudentList` logs `PROPS_CHANGE` for `highlightTop: false -> true`.

```text
[14:30:11.005] [StudentList] MOUNT: Mounted (render #1)
[14:30:11.006] [CourseList] MOUNT: Mounted (render #1)
[14:30:18.412] [StudentList] PROPS_CHANGE: Changed: searchQuery {"searchQuery":{"from":"","to":"Priya"}}
[14:30:18.413] [CourseList] PROPS_CHANGE: Changed: searchQuery {"searchQuery":{"from":"","to":"Priya"}}
[14:30:22.108] [CourseList] UNMOUNT: Unmounted after 2 render(s)
```

## How to Run
```powershell
cd Day-19-React-HOC-Render-Props\exercises\Exercise-2
npm install
npm run dev
```
Open `http://localhost:5174`.
