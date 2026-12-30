import React from 'react';

const DEPT_COLORS = {
  'Computer Science': '#4f46e5',
  Electronics: '#0891b2',
  'Information Technology': '#2563eb',
  'Data Science': '#7c3aed',
  Mechanical: '#ea580c',
};

function getGrade(marks) {
  if (marks >= 90) return { letter: 'A+', cls: 'grade-aplus' };
  if (marks >= 80) return { letter: 'A', cls: 'grade-a' };
  if (marks >= 70) return { letter: 'B', cls: 'grade-b' };
  if (marks >= 60) return { letter: 'C', cls: 'grade-c' };
  return { letter: 'D', cls: 'grade-d' };
}

function StudentCard({ student }) {
  const accent = DEPT_COLORS[student.department] || '#475569';
  const grade = getGrade(student.marks);
  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('');

  return (
    <article
      className="student-card"
      style={{ '--card-accent': accent }}
    >
      <div className="accent-bar" />
      <div className="card-body">
        <div className="card-head">
          <div className="card-avatar">{initials}</div>
          <div className="card-title-group">
            <h3>{student.name}</h3>
            <span className="card-id">{student.id}</span>
          </div>
          <span className={`grade-pill ${grade.cls}`}>Grade {grade.letter}</span>
        </div>

        <div className="dept-tag">{student.department}</div>
        <p className="card-email">{student.email}</p>

        <div className="card-footer">
          <div>
            <span className="score-label">Marks</span>
            <span className="score-value">{student.marks.toFixed(1)}%</span>
          </div>
          <div className="mini-track" aria-hidden="true">
            <div className="mini-fill" style={{ width: `${student.marks}%` }} />
          </div>
        </div>
      </div>
    </article>
  );
}

export default StudentCard;
