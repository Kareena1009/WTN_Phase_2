# Exercise 1 — Higher Order Component: `withLogger`

## Objective
Create a reusable Higher Order Component (`withLogger`) that wraps any React component to log:
- Component **Mount** with timestamp
- Component **Unmount** with timestamp and total render count
- Subsequent **Render Count**
- **Prop Changes** (diffed key-by-key using `Object.is`)

Logs are sent both to the **browser console** (color-coded) and to an **optional visual log panel** via the `onLog` callback prop.

## Implementation Explanation
- File: [`src/hoc/withLogger.jsx`](src/hoc/withLogger.jsx)
- `withLogger(WrappedComponent)` creates a wrapper function component `WithLogger`.
- Uses `useRef` for `renderCountRef`, `prevPropsRef`, and `isMountedRef` so tracking state never triggers extra renders.
- Strips the optional `onLog` callback before spreading `{...restProps}` into `WrappedComponent` so the wrapped component receives only its expected props.
- Sets `WithLogger.displayName = \`withLogger(${componentName})\`` so React DevTools clearly identifies wrapped components.

## Sample Input & Output
**Input interactions**:
1. Initial page load (`GreetingCard` mounted with `Aarav Sharma`, `Computer Science`, `accent="blue"`).
2. Change dropdown to `Priya Nair`.
3. Click **Unmount GreetingCard**.

**Sample Console / Visual Log Output**:
```text
[14:22:01.104] [GreetingCard] MOUNT GreetingCard mounted (render #1)
[14:22:05.842] [GreetingCard] RENDER GreetingCard re-rendered (count: 2)
[14:22:05.843] [GreetingCard] PROPS_CHANGE Changed props: studentName, department
  {"studentName":{"from":"Aarav Sharma","to":"Priya Nair"},"department":{"from":"Computer Science","to":"Electronics"}}
[14:22:09.210] [GreetingCard] UNMOUNT GreetingCard unmounted after 2 render(s)
```

> Note: In development mode, `<React.StrictMode>` mounts, unmounts, and remounts components once to surface side-effect bugs, so you may see an initial extra mount/unmount pair.

## How to Run
```powershell
cd Day-19-React-HOC-Render-Props\exercises\Exercise-1
npm install
npm run dev
```
Open `http://localhost:5173` and inspect both the on-screen Log Panel and Browser DevTools Console.
