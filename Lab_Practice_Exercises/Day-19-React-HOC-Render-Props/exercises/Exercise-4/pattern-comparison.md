# Normal Components vs Higher Order Components vs Render Props

A practical architectural comparison for React code reuse, maintainability, and migration to modern Custom Hooks.

---

## 1. Comparison Matrix

| Criterion | Normal Components | Higher Order Components (HOC) | Render Props | Modern Alternative: Custom Hooks |
| --- | --- | --- | --- | --- |
| **Primary Reuse Mechanism** | Composition via `props` & `children` | Wrapping function returning an enhanced component | Passing a function prop (`render` or `children`) that returns JSX | Calling `useSomething()` directly inside a component |
| **Logic vs UI Separation** | Mixed unless manually split into container/presentational pairs | High — enhancer owns cross-cutting logic | Very High — provider owns state/effects, caller owns JSX | Highest — pure JS logic decoupled from component tree |
| **Prop Collisions** | None (explicit props) | High risk if multiple HOCs inject the same prop name | Low (caller destructures and names variables locally) | None (explicit return destructuring with aliasing) |
| **Wrapper Hell / Nesting** | Low (flat composition) | High in React DevTools (`withA(withB(withC(Comp)))`) | Moderate–High in JSX ("callback pyramid") | None — zero extra nodes in component tree |
| **Readability & Data Origin** | Very clear | Indirection — hard to see where injected props come from | Clear at call site (values are visibly passed to callback) | Clearest — linear top-to-bottom reading |
| **Unit Testing** | Easy (render component with props) | Moderate (test wrapped & unwrapped separately) | Easy (mock or inspect callback arguments) | Easiest (test with `renderHook` or host component) |
| **TypeScript Friendliness** | Excellent | Tricky (typing forwarded & omitted props, generics) | Good (straightforward function signature typing) | Excellent (standard function input/output types) |
| **Dynamic Runtime Flexibility** | Static unless conditional JSX | Static at module definition time | Dynamic per render | Dynamic via arguments and conditional values |
| **Best Use Cases Today** | Standard UI building blocks, layout shells | Legacy libraries, route/auth wrappers, zero-touch logging | Headless UI libraries, virtualized lists, dynamic slot rendering | Almost all shared stateful/effectful logic |

---

## 2. Architecture Diagrams (Mermaid)

### Normal Component Composition
```mermaid
flowchart TD
    Parent["App / Parent"] --> Props["Passes state & handlers via props"]
    Props --> Table["StudentTable"]
    Props --> Cards["StudentCards"]
```

### Higher Order Component (HOC)
```mermaid
flowchart LR
    Base["StudentList"] --> Enhancer["withLogger(StudentList)"]
    Enhancer --> Wrapper["Wrapper Component (logs lifecycle + forwards props)"]
    Wrapper --> Rendered["Rendered StudentList UI"]
```

### Render Props Pattern
```mermaid
flowchart TD
    Provider["StudentFilterProvider (owns query, filter, sort)"] --> Fn["Calls render(state) / children(state)"]
    Fn --> ViewA["StudentTableView"]
    Fn --> ViewB["StudentCardView"]
```

### Modern Custom Hook Equivalent
```mermaid
flowchart LR
    Hook["useStudentFilter(students)"] --> CompA["StudentTableView"]
    Hook --> CompB["StudentCardView"]
```

---

## 3. Side-by-Side Code Snippets

### A. Normal Component (Duplicated Logic Risk)
```jsx
function StudentTable({ students }) {
  const [query, setQuery] = useState('');
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <table>{/* render filtered rows */}</table>
    </>
  );
}
```

### B. Higher Order Component (HOC)
```jsx
function withStudentFilter(WrappedComponent) {
  function WithFilter({ students, ...rest }) {
    const [query, setQuery] = useState('');
    const filtered = students.filter((s) =>
      s.name.toLowerCase().includes(query.toLowerCase())
    );
    return <WrappedComponent {...rest} students={filtered} query={query} setQuery={setQuery} />;
  }
  WithFilter.displayName = `withStudentFilter(${WrappedComponent.displayName || WrappedComponent.name})`;
  return WithFilter;
}

const FilteredTable = withStudentFilter(StudentTable);
```

### C. Render Props
```jsx
function StudentFilterProvider({ students, render }) {
  const [query, setQuery] = useState('');
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );
  return render({ filtered, query, setQuery });
}

// Usage
<StudentFilterProvider
  students={students}
  render={({ filtered, query, setQuery }) => (
    <StudentTable students={filtered} query={query} setQuery={setQuery} />
  )}
/>
```

### D. Modern Custom Hook Alternative
```jsx
function useStudentFilter(students) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(
    () => students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase())),
    [students, query]
  );
  return { filtered, query, setQuery };
}

// Usage
function StudentTable({ students }) {
  const { filtered, query, setQuery } = useStudentFilter(students);
  return <>{/* render input + table */}</>;
}
```

---

## 4. Practical Decision Guide
1. **Use Normal Components** whenever you only need visual composition (`<Card><Header /></Card>`).
2. **Use HOCs** when enhancing existing components externally without editing their internals (e.g., `withLogger`, error/telemetry boundaries, class component interop).
3. **Use Render Props** when building headless components that must invert rendering control to consumers (e.g., table cell renderers, autocomplete items, `<MouseTracker />`).
4. **Use Custom Hooks** as the default choice in modern React 18+ applications for sharing state, effects, data fetching, and subscriptions cleanly without extra wrapper components.
