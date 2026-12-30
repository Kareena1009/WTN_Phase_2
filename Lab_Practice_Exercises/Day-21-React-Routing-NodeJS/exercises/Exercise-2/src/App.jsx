import { Link, Route, Routes, useParams } from 'react-router-dom';

const STUDENTS = [
  { id: '1', name: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
  { id: '2', name: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
  { id: '3', name: 'Rohan Verma', department: 'Information Technology', email: 'rohan.verma@college.edu', marks: 76.0 },
  { id: '4', name: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 },
  { id: '5', name: 'Karthik Reddy', department: 'Mechanical', email: 'karthik.reddy@college.edu', marks: 64.0 }
];

function StudentList() {
  return (
    <div className="card">
      <h2>Select a Student</h2>
      <ul>
        {STUDENTS.map((s) => (
          <li key={s.id}><Link to={`/students/${s.id}`}>{s.name} ({s.department})</Link></li>
        ))}
      </ul>
    </div>
  );
}

function StudentDetail() {
  const { id } = useParams();
  const student = STUDENTS.find((s) => s.id === id);
  if (!student) return <div className="card"><h2>Student Not Found</h2><Link to="/">Back to List</Link></div>;

  return (
    <div className="card">
      <h2>{student.name}</h2>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Marks:</strong> {student.marks}%</p>
      <Link to="/">← Back to Students</Link>
    </div>
  );
}

export default function App() {
  return (
    <main className="container">
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
      </Routes>
    </main>
  );
}
