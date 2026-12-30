import React from 'react';

function StudentList({ students, searchQuery, highlightTop }) {
  const filtered = students.filter((s) =>
    `${s.name} ${s.department} ${s.email}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="list">
      {filtered.length === 0 ? (
        <div className="empty">No students match &quot;{searchQuery}&quot;.</div>
      ) : (
        filtered.map((student) => (
          <div
            key={student.id}
            className={`list-item ${highlightTop && student.marks >= 90 ? 'highlighted' : ''}`}
          >
            <div>
              <div className="item-title">{student.name}</div>
              <div className="item-sub">
                {student.department} &bull; {student.email}
              </div>
            </div>
            <span className={`score-badge ${student.marks < 75 ? 'warn' : ''}`}>
              {student.marks.toFixed(1)}%
            </span>
          </div>
        ))
      )}
    </div>
  );
}

StudentList.displayName = 'StudentList';

export default StudentList;
