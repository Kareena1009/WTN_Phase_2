import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();

  return (
    <section className="not-found card">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p className="muted">
        No route matched <code>{location.pathname}</code>.
      </p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: 12 }}>
        Back to Home
      </Link>
    </section>
  );
}
