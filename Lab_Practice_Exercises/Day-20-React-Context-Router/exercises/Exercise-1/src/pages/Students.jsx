import React from 'react';
import { STUDENTS } from '../data/mockData.js';

export default function Students() {
  return (
    <section>
      <h2>Students Directory</h2>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Marks</th></tr>
        </thead>
        <tbody>
          {STUDENTS.map((s) => (
            <tr key={s.id}>
              <td>#{s.id}</td>
              <td><strong>{s.name}</strong></td>
              <td>{s.department}</td>
              <td>{s.email}</td>
              <td><span className="badge">{s.marks.toFixed(1)}%</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
