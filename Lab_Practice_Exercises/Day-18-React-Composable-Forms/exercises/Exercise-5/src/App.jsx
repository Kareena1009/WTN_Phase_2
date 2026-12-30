import { useState } from 'react';

const INITIAL = [
  { id: 1, studentName: 'Aarav Sharma', rollNumber: 'CS2024001', email: 'aarav.sharma@college.edu', department: 'Computer Science', gender: 'Male' },
  { id: 2, studentName: 'Priya Nair', rollNumber: 'EC2024002', email: 'priya.nair@college.edu', department: 'Electronics', gender: 'Female' }
];

function App() {
  const [students, setStudents] = useState(INITIAL);
  const [form, setForm] = useState({ studentName: '', rollNumber: '', email: '', department: 'Computer Science', gender: 'Female' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.rollNumber.trim() || !form.email.trim()) return;
    setStudents((prev) => [...prev, { id: Date.now(), ...form }]);
    setForm({ studentName: '', rollNumber: '', email: '', department: 'Computer Science', gender: 'Female' });
  };

  return (
    <main className="layout">
      <section className="card">
        <h2>Register Student</h2>
        <form onSubmit={handleSubmit}>
          <input placeholder="Student Name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} required />
          <input placeholder="Roll Number (e.g. DS2024004)" value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} required />
          <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
            <option>Computer Science</option>
            <option>Electronics</option>
            <option>Data Science</option>
            <option>Mechanical</option>
          </select>
          <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </select>
          <button type="submit">Add to Directory</button>
        </form>
      </section>

      <section className="card">
        <h2>Submitted Students ({students.length})</h2>
        <table>
          <thead><tr><th>Name</th><th>Roll No</th><th>Department</th><th>Gender</th><th>Email</th></tr></thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.studentName}</td>
                <td>{s.rollNumber}</td>
                <td>{s.department}</td>
                <td>{s.gender}</td>
                <td>{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default App;
