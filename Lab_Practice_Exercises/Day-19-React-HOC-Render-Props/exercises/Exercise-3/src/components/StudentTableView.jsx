import React from 'react';

export default function StudentTableView({ students }) {
  if (students.length === 0) {
    return <div className="status-box">No students match the current filter.</div>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Department</th>
          <th>Email</th>
          <th>Marks</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>#{student.id}</td>
            <td><strong>{student.name}</strong></td>
            <td>{student.department}</td>
            <td>{student.email}</td>
            <td>{student.marks.toFixed(1)}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
