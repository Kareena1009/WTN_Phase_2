import React from 'react';

export default function About() {
  return (
    <section className="card">
      <h2>About (`/about`)</h2>
      <p>This app demonstrates declarative client-side routing powered by <code>react-router-dom@6.27.0</code>.</p>
      <p className="muted">Try clicking &quot;Test 404&quot; in the navbar or entering any invalid path in the browser address bar.</p>
    </section>
  );
}
