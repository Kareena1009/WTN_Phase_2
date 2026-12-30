import React from 'react';

function StudentList({ students, selectedId, onSelect }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Select a Student</h2>
        <span className="hint-text">Click a row</span>
      </div>
      <div className="list-group" role="listbox" aria-label="Students">
        {students.map((student) => {
          const isActive = student.id === selectedId;
          return (
            <button
              key={student.id}
              type="button"
              role="option"
              aria-selected={isActive}
              className={`list-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelect(student.id)}
            >
              <div className="item-main">
                <strong>{student.name}</strong>
                <span>{student.department}</span>
              </div>
              <span className="item-id">{student.id}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default StudentList;
