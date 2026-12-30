import React from 'react';

function getStanding(marks) {
  if (marks >= 90) return { label: 'Outstanding (A+)', cls: 'grade-aplus' };
  if (marks >= 80) return { label: 'Excellent (A)', cls: 'grade-a' };
  if (marks >= 70) return { label: 'Good (B)', cls: 'grade-b' };
  return { label: 'Satisfactory (C)', cls: 'grade-c' };
}

function StudentDetails({ student }) {
  if (!student) {
    return (
      <section className="panel empty-state">
        <p>Select a student from the list to view their profile.</p>
      </section>
    );
  }

  const standing = getStanding(student.marks);
  const initials = student.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <section className="panel detail-panel">
      <div className="detail-top">
        <div className="avatar">{initials}</div>
        <div>
          <h2>{student.name}</h2>
          <p className="dept-sub">{student.department}</p>
        </div>
        <span className={`grade-pill ${standing.cls}`}>{standing.label}</span>
      </div>

      <dl className="detail-list">
        <div>
          <dt>Student ID</dt>
          <dd className="mono">{student.id}</dd>
        </div>
        <div>
          <dt>Email Address</dt>
          <dd>{student.email}</dd>
        </div>
        <div>
          <dt>Department</dt>
          <dd>{student.department}</dd>
        </div>
        <div>
          <dt>Marks Scored</dt>
          <dd className="marks-big">{student.marks.toFixed(1)} / 100</dd>
        </div>
      </dl>

      <div className="bar-wrap">
        <div className="bar-fill" style={{ width: `${student.marks}%` }} />
      </div>
    </section>
  );
}

export default StudentDetails;
