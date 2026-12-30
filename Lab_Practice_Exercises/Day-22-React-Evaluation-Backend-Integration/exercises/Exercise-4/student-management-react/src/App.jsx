import { useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { StudentProvider, useStudents } from './context/StudentContext';

function DashboardPage() {
  const { students } = useStudents();
  const total = students.length;
  const avg = total ? (students.reduce((s, x) => s + Number(x.marks), 0) / total).toFixed(1) : 0;
  const passRate = total ? Math.round((students.filter((s) => s.marks >= 50).length / total) * 100) : 0;
  const top = [...students].sort((a, b) => b.marks - a.marks)[0];

  return (
    <section>
      <h2>Dashboard Overview</h2>
      <div className="kpi-grid">
        <div className="kpi"><span>Total Students</span><strong>{total}</strong></div>
        <div className="kpi"><span>Average Marks</span><strong>{avg}%</strong></div>
        <div className="kpi"><span>Pass Rate</span><strong>{passRate}%</strong></div>
        <div className="kpi"><span>Top Performer</span><strong>{top ? `${top.studentName} (${top.marks})` : '—'}</strong></div>
      </div>
    </section>
  );
}

function StudentListPage() {
  const { students, deleteStudent } = useStudents();
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');

  const departments = ['All', ...new Set(students.map((s) => s.department))];
  const filtered = students.filter((s) => {
    const matchDept = dept === 'All' || s.department === dept;
    const q = search.toLowerCase();
    return matchDept && (s.studentName.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
  });

  return (
    <section className="card">
      <div className="toolbar">
        <input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={dept} onChange={(e) => setDept(e.target.value)}>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
        <Link className="btn" to="/add">+ Add Student</Link>
      </div>
      <table>
        <thead>
          <tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Marks</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {filtered.map((s) => (
            <tr key={s.studentId}>
              <td>{s.studentId}</td>
              <td><Link to={`/students/${s.studentId}`}>{s.studentName}</Link></td>
              <td>{s.department}</td>
              <td>{s.email}</td>
              <td><strong>{s.marks}</strong></td>
              <td className="actions">
                <Link to={`/edit/${s.studentId}`}>Edit</Link>
                <button className="link-danger" onClick={() => deleteStudent(s.studentId)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function StudentFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, addStudent, updateStudent } = useStudents();
  const existing = id ? students.find((s) => s.studentId === Number(id)) : null;

  const [form, setForm] = useState(
    existing || { studentName: '', department: 'Computer Science', email: '', marks: '' }
  );
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.email.includes('@') || Number(form.marks) < 0 || Number(form.marks) > 100) {
      setFormError('Please provide a valid name, email, and marks between 0 and 100.');
      return;
    }
    const payload = { ...form, marks: Number(form.marks) };
    if (existing) {
      await updateStudent(id, payload);
    } else {
      await addStudent(payload);
    }
    navigate('/students');
  };

  return (
    <section className="card narrow">
      <h2>{existing ? 'Update Student' : 'Register New Student'}</h2>
      {formError && <p className="err">{formError}</p>}
      <form onSubmit={handleSubmit} className="stack">
        <input placeholder="Student Name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} required />
        <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
          <option>Computer Science</option>
          <option>Electronics</option>
          <option>Information Technology</option>
          <option>Data Science</option>
          <option>Mechanical</option>
        </select>
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input type="number" step="0.5" min="0" max="100" placeholder="Marks (0-100)" value={form.marks} onChange={(e) => setForm({ ...form, marks: e.target.value })} required />
        <button className="btn" type="submit">{existing ? 'Save Changes' : 'Register Student'}</button>
      </form>
    </section>
  );
}

function StudentDetailPage() {
  const { id } = useParams();
  const { students } = useStudents();
  const student = students.find((s) => s.studentId === Number(id));
  if (!student) return <div className="card">Student not found. <Link to="/students">Back</Link></div>;
  return (
    <div className="card narrow">
      <h2>{student.studentName}</h2>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Marks:</strong> {student.marks}%</p>
      <Link to="/students">← Back to List</Link>
    </div>
  );
}

function AppShell() {
  const { loading, error, demoMode, loadStudents } = useStudents();

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <nav>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/students">Students</NavLink>
          <NavLink to="/add">Register</NavLink>
        </nav>
      </header>
      <main className="main">
        {loading && <div className="banner info">Loading data from Spring Boot API...</div>}
        {error && (
          <div className="banner warn">
            <span>{error}</span>
            <button onClick={loadStudents}>Retry Live API</button>
          </div>
        )}
        {!loading && !demoMode && <div className="banner ok">Connected to Live Spring Boot API (:8080)</div>}
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/students" element={<StudentListPage />} />
          <Route path="/students/:id" element={<StudentDetailPage />} />
          <Route path="/add" element={<StudentFormPage />} />
          <Route path="/edit/:id" element={<StudentFormPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <StudentProvider>
      <AppShell />
    </StudentProvider>
  );
}
