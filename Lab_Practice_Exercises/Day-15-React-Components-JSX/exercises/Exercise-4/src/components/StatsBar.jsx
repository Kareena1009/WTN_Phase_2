import React from 'react';

function StatsBar({ students }) {
  const total = students.length;
  const average = total
    ? students.reduce((sum, s) => sum + s.marks, 0) / total
    : 0;
  const topStudent = students.reduce(
    (best, current) => (current.marks > best.marks ? current : best),
    students[0]
  );
  const distinctionCount = students.filter((s) => s.marks >= 85).length;

  return (
    <section className="stats-bar" aria-label="Cohort summary statistics">
      <div className="stat-card">
        <span className="stat-label">Total Students</span>
        <strong className="stat-value">{total}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Average Marks</span>
        <strong className="stat-value">{average.toFixed(1)}%</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Top Performer</span>
        <strong className="stat-value">{topStudent.marks.toFixed(1)}%</strong>
        <span className="stat-sub">{topStudent.name}</span>
      </div>
      <div className="stat-card">
        <span className="stat-label">Distinction (85%+)</span>
        <strong className="stat-value">{distinctionCount}</strong>
      </div>
    </section>
  );
}

export default StatsBar;
