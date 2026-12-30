import { Route, Routes, useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="card">
      <h2>Home Page</h2>
      <p>Use programmatic navigation with <code>useNavigate()</code>:</p>
      <div className="row">
        <button onClick={() => navigate('/students')}>Go to Students</button>
        <button onClick={() => navigate('/courses')}>Go to Courses</button>
      </div>
    </div>
  );
}

function StudentsPage() {
  const navigate = useNavigate();
  return (
    <div className="card">
      <h2>Students Page</h2>
      <p>Aarav Sharma, Priya Nair, Rohan Verma, Ananya Iyer, Karthik Reddy</p>
      <div className="row">
        <button onClick={() => navigate(-1)}>← Back</button>
        <button onClick={() => navigate('/courses')}>Next: Courses →</button>
      </div>
    </div>
  );
}

function CoursesPage() {
  const navigate = useNavigate();
  return (
    <div className="card">
      <h2>Courses Page</h2>
      <p>CS301 Spring Boot, CS302 React JS, DS401 Machine Learning</p>
      <div className="row">
        <button onClick={() => navigate(-1)}>← Back</button>
        <button onClick={() => navigate('/')}>Home</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <main className="container">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/courses" element={<CoursesPage />} />
      </Routes>
    </main>
  );
}
