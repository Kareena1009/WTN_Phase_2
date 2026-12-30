import React from 'react';

function StudentDetails({ student }) {
  if (!student) {
    return (
      <section className="panel empty-panel">
        <p>No student record available.</p>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>StudentDetails Component</h2>
        <span className="status-pill">Featured Profile</span>
      </div>
      <div className="detail-grid">
        <div className="detail-item">
          <span className="label">Full Name</span>
          <span className="value">{student.name}</span>
        </div>
        <div className="detail-item">
          <span className="label">Student ID</span>
          <span className="value mono">{student.id}</span>
        </div>
        <div className="detail-item">
          <span className="label">Department</span>
          <span className="value">{student.department}</span>
        </div>
        <div className="detail-item">
          <span className="label">Email</span>
          <span className="value">{student.email}</span>
        </div>
        <div className="detail-item full-width">
          <span className="label">Overall Marks</span>
          <span className="value accent-value">{student.marks.toFixed(1)} / 100</span>
        </div>
      </div>
    </section>
  );
}

export default StudentDetails;
