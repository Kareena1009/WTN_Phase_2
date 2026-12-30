// Import React hooks if the component manages local state
import React from 'react';

// Functional component names MUST start with a capital letter (PascalCase)
function App() {
  // Plain JavaScript values can be embedded inside JSX using curly braces {}
  const appTitle = 'Student Portal';

  // A component returns a SINGLE root JSX element (or a Fragment <>...</>)
  return (
    <main className="container">
      {/* Note: JSX uses `className` instead of HTML's `class` attribute */}
      <h1>{appTitle}</h1>
      <p>Edit src/App.jsx and save to see Hot Module Replacement in action.</p>
    </main>
  );
}

// Default export allows `import App from './App.jsx'` inside main.jsx
export default App;
