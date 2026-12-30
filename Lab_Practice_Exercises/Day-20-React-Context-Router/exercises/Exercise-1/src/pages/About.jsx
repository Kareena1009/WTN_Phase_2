import React from 'react';

export default function About() {
  return (
    <section className="card">
      <h2>About This Portal</h2>
      <p>
        Built for <strong>Wipro TalentNext Full-Stack Practice — Day 20 (Exercise 1)</strong>. This
        app organizes UI into clean page components (<code>Home</code>, <code>Students</code>,{' '}
        <code>Courses</code>, <code>About</code>) using React state for navigation.
      </p>
      <p className="muted">
        In Exercise 2, we upgrade this exact layout to URL-driven routing using{' '}
        <code>react-router-dom</code> v6.
      </p>
    </section>
  );
}
