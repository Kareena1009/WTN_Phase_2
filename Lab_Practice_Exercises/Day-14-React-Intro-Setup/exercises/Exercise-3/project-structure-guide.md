# React + Vite Project Structure Guide

Understanding how every file in a Vite-powered React project works together makes debugging, adding packages, and organizing features straightforward.

## 1. Boot Flow Diagram

```mermaid
flowchart LR
    A["index.html<br/>(Empty #root container)"] --> B["script type='module'<br/>src='/src/main.jsx'"]
    B --> C["src/main.jsx<br/>(ReactDOM.createRoot)"]
    C --> D["src/App.jsx<br/>(Root React Component)"]
    D --> E["Child Components<br/>(JSX -> Virtual DOM)"]
    E --> F["Browser DOM<br/>(Rendered UI inside #root)"]
```

1. The browser loads **`index.html`**, which contains a single `<div id="root"></div>`.
2. The module script tag tells the browser (and Vite dev server) to load **`/src/main.jsx`**.
3. **`main.jsx`** imports `React`, `ReactDOM`, global styles (`index.css`), and the root `App` component, then mounts `<App />` into `#root` using `ReactDOM.createRoot(...)`.
4. **`App.jsx`** returns JSX representing the UI tree and composes child components.
5. React converts JSX into Virtual DOM elements, reconciles updates efficiently, and commits changes to the real Browser DOM.

---

## 2. Folder & File Breakdown

| Path | Purpose | Notes |
| --- | --- | --- |
| `package.json` | Project manifest: name, version, npm scripts (`dev`, `build`, `preview`), `dependencies`, and `devDependencies`. | Commit this file. Do **not** commit `node_modules/`. |
| `package-lock.json` | Exact locked dependency tree for reproducible installs across machines. | Generated automatically by `npm install`. Commit this file. |
| `vite.config.js` | Vite build/dev-server configuration (plugins, port, proxy rules, path aliases). | Uses `@vitejs/plugin-react` for JSX transform & Fast Refresh. |
| `index.html` | Application HTML shell loaded first by the browser. | Lives at project **root** (unlike CRA's `public/index.html`). |
| `public/` | Static assets served **as-is** at the root URL (e.g., `public/favicon.svg` → `/favicon.svg`). | Files here are **not** bundled/hashed by Vite. |
| `src/` | All application source code: components, styles, hooks, utilities, and imported assets. | Processed, optimized, and hashed during `npm run build`. |
| `src/main.jsx` | JavaScript entry point that mounts React into `#root`. | Wraps `<App />` in `<React.StrictMode>` for dev-time checks. |
| `src/App.jsx` | Top-level React component defining the layout and composing features. | Default-exported and rendered by `main.jsx`. |
| `src/index.css` | Global CSS styles imported once in `main.jsx`. | Sets CSS variables, resets, typography, and base layout rules. |
| `dist/` | Production build output created by `npm run build`. | Git-ignored; deploy this folder to hosting platforms. |

---

## 3. Annotated Example Copies

Review the line-by-line annotated files inside [`annotated-examples/`](annotated-examples/):
- [`package.annotated.json`](annotated-examples/package.annotated.json) — explains scripts, `"type": "module"`, dependencies vs devDependencies
- [`vite.config.annotated.js`](annotated-examples/vite.config.annotated.js) — explains Vite plugins and dev server configuration
- [`index.annotated.html`](annotated-examples/index.annotated.html) — explains `#root` and module script loading
- [`main.annotated.jsx`](annotated-examples/main.annotated.jsx) — explains `createRoot`, `StrictMode`, and global CSS import
- [`App.annotated.jsx`](annotated-examples/App.annotated.jsx) — explains functional component structure, JSX rules, and exports

---

## 4. `public/` vs `src/assets/`

- Use **`public/`** when a file needs a **fixed public URL** (like `robots.txt`, `favicon.ico`, or external manifests). Reference it with `/filename.png`.
- Use **`src/assets/`** for **UI images, SVGs, and icons** used inside components. Import them via ES modules (`import logo from './assets/logo.svg'`) so Vite bundles, inlines small assets, and adds cache-busting hashes.
