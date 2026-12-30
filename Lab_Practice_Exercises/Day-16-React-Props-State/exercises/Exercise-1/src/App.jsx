import StudentCard from './components/StudentCard';

const STUDENTS = [
  { studentId: 101, studentName: 'Aarav Sharma', department: 'Computer Science', marks: 88.5 },
  { studentId: 102, studentName: 'Priya Nair', department: 'Electronics', marks: 92.0 },
  { studentId: 103, studentName: 'Rohan Verma', department: 'Information Technology', marks: 76.0 },
  { studentId: 104, studentName: 'Ananya Iyer', department: 'Data Science', marks: 95.5 },
  { studentId: 105, studentName: 'Karthik Reddy', department: 'Mechanical', marks: 64.0 }
];

function App() {
  return (
    <main className="container">
      <h1>Student Directory (Props Demo)</h1>
      <p className="subtitle">Passing studentId, studentName, department, and marks as props to StudentCard.</p>
      <section className="grid">
        {STUDENTS.map((s) => (
          <StudentCard
            key={s.studentId}
            studentId={s.studentId}
            studentName={s.studentName}
            department={s.department}
            marks={s.marks}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
