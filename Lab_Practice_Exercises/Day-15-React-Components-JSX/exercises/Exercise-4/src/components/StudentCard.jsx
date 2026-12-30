import React from 'react';

const DEPT_COLORS = {
  'Computer Science': '#4f46e5',
  Electronics: '#0891b2',
  'Information Technology': '#2563eb',
  'Data Science': '#7c3aed',
  Mechanical: '#ea580c',
};

function getGrade(marks) {
  if (marks >= 90) return { label: 'A+', cls: 'g-aplus' };
  if (marks >= 80) return { label: 'A', cls: 'g-a' };
  if (marks >= 70) return { label: 'B', cls: 'g-b' };
  return { label: 'C', cls: 'g-c' };
}

function StudentCard({ student }) {
  const accent = DEPT_COLORS[student.department] || '#475569';
  const grade = getGrade(student.marks);
  const initials = student.name
    .split(' ')
    .map((p) => p[0])
    .join('');

  return (
    <article className="student-card" style={{ '--accent': accent }}>
      <div className="card-stripe" />
      <div className="card-content">
        <div className="card-top">
          <div className="avatar">{initials}</div>
          <div className="card-identity">
            <h3>{student.name}</h3>
            <span className="id-text">{student.id}</span>
          </div>
          <span className={`grade-badge ${grade.cls}`}>{grade.label}</span>
        </div>

        <span className="dept-chip">{student.department}</span>
        <p className="email-text">{student.email}</p>

        <div className="score-row">
          <span>Marks</span>
          <strong>{student.marks.toFixed(1)} / 100</strong>
        </div>
        <div className="bar-bg">
          <div className="bar-fg" style={{ width: `${student.marks}%` }} />
        </div>
      </div>
    </article>
  );
}

export default StudentCard;
