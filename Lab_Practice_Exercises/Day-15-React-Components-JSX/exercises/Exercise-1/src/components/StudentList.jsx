import React from 'react';

function StudentList({ students }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>StudentList Component</h2>
        <span className="count-pill">{students.length} Students</span>
      </div>
      <ul className="student-list">
        {students.map((student) => (
          <li key={student.id} className="student-row">
            <div>
              <strong>{student.name}</strong>
              <span className="row-meta">
                {student.id} • {student.department}
              </span>
            </div>
            <span className="marks-chip">{student.marks.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default StudentList;
