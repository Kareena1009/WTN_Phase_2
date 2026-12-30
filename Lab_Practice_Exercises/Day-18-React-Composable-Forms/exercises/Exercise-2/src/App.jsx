import { useState } from 'react';

function App() {
  const [form, setForm] = useState({
    studentName: 'Aarav Sharma',
    rollNumber: 'CS2024001',
    email: 'aarav.sharma@college.edu',
    department: 'Computer Science',
    gender: 'Male'
  });

  const updateField = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <main className="layout">
      <section className="card">
        <h2>Controlled Form</h2>
        <input name="studentName" value={form.studentName} onChange={updateField} placeholder="Student Name" />
        <input name="rollNumber" value={form.rollNumber} onChange={updateField} placeholder="Roll Number" />
        <input name="email" value={form.email} onChange={updateField} placeholder="Email" />
        <select name="department" value={form.department} onChange={updateField}>
          <option>Computer Science</option>
          <option>Electronics</option>
          <option>Data Science</option>
        </select>
      </section>
      <section className="card preview">
        <h2>Live Controlled State Preview</h2>
        <pre>{JSON.stringify(form, null, 2)}</pre>
      </section>
    </main>
  );
}

export default App;
