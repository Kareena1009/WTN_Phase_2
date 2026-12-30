# Vite vs Create React App (CRA)

**Create React App (`react-scripts`)** was officially deprecated by the React team (and removed from official getting-started documentation). **Vite** is now the standard, lightweight build tool for standalone React apps.

## Side-by-Side Comparison

| Feature | Create React App (Deprecated) | Vite (Modern Standard) |
| --- | --- | --- |
| **Maintenance Status** | Unmaintained / Deprecated | Actively maintained |
| **Dev Server Start** | Bundles entire app first (slow: 10–40s) | Native ES Modules + esbuild (instant: < 1s) |
| **Hot Module Replacement (HMR)** | Rebuilds dependency graph on edits | Updates only the changed module (instant) |
| **Bundler** | Webpack 5 | esbuild (dev) + Rollup (production build) |
| **Config File** | Hidden inside `react-scripts` (must `eject`) | Simple, explicit `vite.config.js` |
| **Entry Point** | `public/index.html` (auto-injected script) | Root `index.html` with `<script type="module" src="/src/main.jsx">` |
| **JSX File Extension** | `.js` or `.jsx` allowed | `.jsx` required for JSX syntax |
| **Environment Variables** | `REACT_APP_*` via `process.env` | `VITE_*` via `import.meta.env` |
| **Production Command** | `npm run build` → `build/` | `npm run build` → `dist/` |
| **Install Size** | Very heavy (`node_modules` ~250–400 MB) | Lightweight (~60–100 MB) |

## Directory Comparison

### Deprecated Create React App
```text
my-cra-app/
├── package.json         # Depends on react-scripts
├── public/
│   └── index.html       # Hidden script injection
└── src/
    ├── index.js         # Entry point
    └── App.js
```

### Modern Vite React App (`student-react-app`)
```text
student-react-app/
├── index.html           # Explicit ES module entry point
├── package.json         # Depends on vite + @vitejs/plugin-react
├── vite.config.js       # Clean plugin & server configuration
└── src/
    ├── main.jsx         # Calls createRoot()
    ├── App.jsx          # Root UI component
    └── index.css        # Global styles
```

## Scaffolding Command Used
```bash
npm create vite@latest student-react-app -- --template react
cd student-react-app
npm install
npm run dev
```
