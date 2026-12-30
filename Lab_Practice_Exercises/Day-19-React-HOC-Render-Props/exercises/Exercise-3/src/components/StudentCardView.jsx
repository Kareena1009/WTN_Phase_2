import React from 'react';

export default function StudentCardView({ students }) {
  if (students.length === 0) {
    return <div className="status-box">No students match the current filter.</div>;
  }

  return (
    <div className="cards-grid">
      {students.map((student) => (
        <article key={student.id} className="student-card">
          <h3>{student.name}</h3>
          <p>{student.department}</p>
          <p>{student.email}</p>
          <span className={`badge ${student.marks < 75 ? 'average' : ''}`}>
            Marks: {student.marks.toFixed(1)}%
          </span>
        </article>
      ))}
    </div>
  );
}
