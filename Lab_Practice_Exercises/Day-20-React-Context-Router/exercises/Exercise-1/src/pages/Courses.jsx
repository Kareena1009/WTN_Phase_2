import React from 'react';
import { COURSES } from '../data/mockData.js';

export default function Courses() {
  return (
    <section>
      <h2>Courses Catalog</h2>
      <div className="grid">
        {COURSES.map((c) => (
          <article className="card" key={c.code}>
            <span className="badge">{c.code}</span>
            <h3 style={{ marginTop: 10 }}>{c.title}</h3>
            <p className="muted">{c.instructor}</p>
            <p className="muted" style={{ marginBottom: 0 }}>Credits: <strong>{c.credits}</strong></p>
          </article>
        ))}
      </div>
    </section>
  );
}
