import { useState } from 'react';
import { StudentProvider, useStudents } from './context/StudentContext';

function StudentSummaryHeader() {
  const { students } = useStudents();
  const avg = (students.reduce((s, x) => s + Number(x.marks), 0) / students.length).toFixed(1);
  return <header className="banner">Total Students: <strong>{students.length}</strong> | Class Avg: <strong>{avg}%</strong></header>;
}

function StudentQuickAdd() {
  const { addStudent } = useStudents();
  const [name, setName] = useState('');
  return (
    <form className="row" onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; addStudent({ studentName: name, department: 'Computer Science', marks: 85 }); setName(''); }}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Add student to Context..." />
      <button type="submit">Add</button>
    </form>
  );
}

function StudentListPanel() {
  const { students } = useStudents();
  return (
    <ul>
      {students.map((s) => <li key={s.id}>{s.studentName} — {s.department} ({s.marks}%)</li>)}
    </ul>
  );
}

export default function App() {
  return (
    <StudentProvider>
      <main className="card">
        <h1>React Context API Demo</h1>
        <StudentSummaryHeader />
        <StudentQuickAdd />
        <StudentListPanel />
      </main>
    </StudentProvider>
  );
}
