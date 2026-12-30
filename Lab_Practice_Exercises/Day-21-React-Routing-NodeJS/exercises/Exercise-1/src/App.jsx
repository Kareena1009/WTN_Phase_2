import { Navigate, NavLink, Outlet, Route, Routes } from 'react-router-dom';

function StudentsLayout() {
  return (
    <section className="card">
      <h2>Students Portal (Nested Layout)</h2>
      <nav className="subnav">
        <NavLink to="overview">Overview</NavLink>
        <NavLink to="list">Student List</NavLink>
        <NavLink to="stats">Department Stats</NavLink>
      </nav>
      <div className="fade-in">
        <Outlet />
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="container">
      <nav className="topnav">
        <NavLink to="/students">Students Section</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/students/overview" replace />} />
        <Route path="/students" element={<StudentsLayout />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<p>Welcome to the Students Portal. Use the sub-tabs above to switch nested views.</p>} />
          <Route path="list" element={<ul><li>Aarav Sharma — Computer Science</li><li>Priya Nair — Electronics</li><li>Ananya Iyer — Data Science</li></ul>} />
          <Route path="stats" element={<p>Total Enrolled: 5 | Average Marks: 83.2%</p>} />
        </Route>
      </Routes>
    </main>
  );
}
