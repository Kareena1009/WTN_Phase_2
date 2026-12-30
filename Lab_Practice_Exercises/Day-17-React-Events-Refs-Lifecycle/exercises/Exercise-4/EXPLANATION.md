# Exercise 4: Implementing Lifecycle Behavior with `useEffect`

## Comparison Matrix

| Class Lifecycle Method | `useEffect` Equivalent |
| :--- | :--- |
| `componentDidMount()` | `useEffect(() => { ... }, [])` |
| `componentDidUpdate(prevProps)` | `useEffect(() => { ... }, [prop])` |
| `componentWillUnmount()` | `return () => { cleanup(); }` inside `useEffect` |

## Instructions to Execute
```bash
npm install && npm run dev
```
