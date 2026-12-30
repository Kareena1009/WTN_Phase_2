import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>React Router v6 Navigation</h1>
        <p>
          Navigate smoothly between routes using <code>BrowserRouter</code>, <code>Routes</code>,{' '}
          <code>Route</code>, and <code>NavLink</code> with automatic active highlighting.
        </p>
        <Link to="/students" className="btn">View Students</Link>
        <Link to="/courses" className="btn">Browse Courses</Link>
      </section>
      <div className="grid">
        <div className="card"><h3>Active NavLink</h3><p className="muted">Uses the <code>isActive</code> callback to highlight the current route.</p></div>
        <div className="card"><h3>SPA History</h3><p className="muted">Browser back/forward and bookmarkable URLs work without page reloads.</p></div>
        <div className="card"><h3>404 Fallback</h3><p className="muted">Catch-all <code>path=&quot;*&quot;</code> renders a helpful NotFound page.</p></div>
      </div>
    </>
  );
}
