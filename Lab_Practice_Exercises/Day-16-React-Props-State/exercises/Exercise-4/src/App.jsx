import { useState } from 'react';

const INITIAL_STUDENTS = [
  { studentId: 1, studentName: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
  { studentId: 2, studentName: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
  { studentId: 3, studentName: 'Rohan Verma', department: 'Information Technology', email: 'rohan.verma@college.edu', marks: 76.0 },
  { studentId: 4, studentName: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 },
  { studentId: 5, studentName: 'Karthik Reddy', department: 'Mechanical', email: 'karthik.reddy@college.edu', marks: 64.0 }
];

function App() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');

  const departments = ['All', ...new Set(INITIAL_STUDENTS.map((s) => s.department))];

  const filtered = INITIAL_STUDENTS.filter((s) => {
    const matchesDept = department === 'All' || s.department === department;
    const q = query.toLowerCase();
    const matchesQuery = s.studentName.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
    return matchesDept && matchesQuery;
  });

  return (
    <main className="container">
      <h1>Student Search</h1>
      <div className="controls">
        <input
          type="search"
          placeholder="Search by name or email..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={department} onChange={(e) => setDepartment(e.target.value)}>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <p className="count">Showing {filtered.length} of {INITIAL_STUDENTS.length} students</p>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Marks</th></tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan="5" className="empty">No matching students found.</td></tr>
          ) : (
            filtered.map((s) => (
              <tr key={s.studentId}>
                <td>{s.studentId}</td>
                <td>{s.studentName}</td>
                <td>{s.department}</td>
                <td>{s.email}</td>
                <td>{s.marks}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </main>
  );
}

export default App;
