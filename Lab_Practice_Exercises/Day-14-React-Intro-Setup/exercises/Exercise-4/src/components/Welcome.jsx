import React from 'react';

function getPerformanceMeta(marks) {
  if (marks >= 85) {
    return { label: 'Distinction', className: 'badge-success' };
  }
  if (marks >= 70) {
    return { label: 'First Class', className: 'badge-info' };
  }
  if (marks >= 40) {
    return { label: 'Pass', className: 'badge-warning' };
  }
  return { label: 'Needs Support', className: 'badge-danger' };
}

function Welcome({ student }) {
  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  const performance = getPerformanceMeta(student.marks);

  return (
    <article className="welcome-card">
      <div className="welcome-banner">
        <div className="avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="banner-text">
          <p className="eyebrow">Welcome to the Student Portal</p>
          <h1>{student.name}</h1>
          <p className="dept-line">
            {student.department} • {student.semester}
          </p>
        </div>
        <span className={`status-badge ${performance.className}`}>
          <span className="dot" />
          {student.status} • {performance.label}
        </span>
      </div>

      <div className="info-grid">
        <div className="info-box">
          <span className="info-label">Student ID</span>
          <span className="info-value mono">{student.id}</span>
        </div>
        <div className="info-box">
          <span className="info-label">Department</span>
          <span className="info-value">{student.department}</span>
        </div>
        <div className="info-box">
          <span className="info-label">Email Address</span>
          <span className="info-value">{student.email}</span>
        </div>
        <div className="info-box">
          <span className="info-label">Overall Marks</span>
          <span className="info-value marks-value">
            {student.marks.toFixed(1)} <small>/ 100</small>
          </span>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Academic Performance</span>
          <span>{student.marks.toFixed(1)}%</span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={student.marks} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${student.marks}%` }} />
        </div>
      </div>

      <footer className="welcome-footer">
        <span>Today: {formattedDate}</span>
        <span>Wipro TalentNext • React Track</span>
      </footer>
    </article>
  );
}

export default Welcome;
