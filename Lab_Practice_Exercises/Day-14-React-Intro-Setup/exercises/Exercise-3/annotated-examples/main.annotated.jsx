// Core React library (JSX runtime, hooks, StrictMode)
import React from 'react';

// React 18 client renderer used to mount React into a browser DOM node
import ReactDOM from 'react-dom/client';

// Root component representing the entire UI tree
import App from './App.jsx';

// Global stylesheet imported once so Vite bundles and injects it into the page
import './index.css';

// Locate <div id="root"></div> from index.html
const rootElement = document.getElementById('root');

// Create a React 18 root and render the component tree
ReactDOM.createRoot(rootElement).render(
  // StrictMode runs extra checks in development (e.g., double-invoking effects)
  // to help catch bugs early. It has ZERO impact on production builds.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
