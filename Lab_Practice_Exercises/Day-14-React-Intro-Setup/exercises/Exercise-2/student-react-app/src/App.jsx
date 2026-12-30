import React, { useState } from 'react';

function App() {
  const [clicks, setClicks] = useState(0);

  return (
    <main className="page">
      <section className="card">
        <span className="pill">Day 14 • Exercise 2</span>
        <h1>student-react-app</h1>
        <p className="subtitle">
          Your React <strong>18.3.1</strong> application powered by{' '}
          <strong>Vite 5.4.10</strong> is up and running with instant Hot Module
          Replacement (HMR).
        </p>

        <div className="meta-grid">
          <div className="meta-item">
            <span className="meta-label">React</span>
            <span className="meta-value">{React.version}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Build Tool</span>
            <span className="meta-value">Vite 5.4.10</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Entry Point</span>
            <span className="meta-value">src/main.jsx</span>
          </div>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => setClicks((count) => count + 1)}
        >
          Test HMR Counter: {clicks}
        </button>

        <p className="hint">
          Edit <code>src/App.jsx</code> and save to see instant updates without
          a full page reload.
        </p>
      </section>
    </main>
  );
}

export default App;
