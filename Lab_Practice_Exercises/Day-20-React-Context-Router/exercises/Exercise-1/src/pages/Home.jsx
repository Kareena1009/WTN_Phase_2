import React from 'react';
import { COURSES, STUDENTS } from '../data/mockData.js';

export default function Home() {
  const avgMarks = (STUDENTS.reduce((acc, s) => acc + s.marks, 0) / STUDENTS.length).toFixed(1);

  return (
    <>
      <section className="hero">
        <h1>TalentNext Campus Portal</h1>
        <p>Multi-page React application showcasing Home, Students, Courses, and About views.</p>
      </section>
      <div className="grid">
        <div className="card"><h3>Total Students</h3><p className="muted" style={{ fontSize: '1.8rem', margin: 0, color: '#1d4ed8', fontWeight: 800 }}>{STUDENTS.length}</p></div>
        <div className="card"><h3>Active Courses</h3><p className="muted" style={{ fontSize: '1.8rem', margin: 0, color: '#0f766e', fontWeight: 800 }}>{COURSES.length}</p></div>
        <div className="card"><h3>Average Marks</h3><p className="muted" style={{ fontSize: '1.8rem', margin: 0, color: '#7c3aed', fontWeight: 800 }}>{avgMarks}%</p></div>
      </div>
    </>
  );
}
