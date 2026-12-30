import React from 'react';
import StudentCard from './StudentCard.jsx';

function StudentList({ students }) {
  return (
    <section className="roster-section">
      <div className="section-head">
        <h2>All Students</h2>
        <span>{students.length} records rendered via .map()</span>
      </div>
      <div className="cards-grid">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </section>
  );
}

export default StudentList;
