import React from 'react';
import StudentCard from './components/StudentCard.jsx';

const featuredStudents = [
  {
    id: 'CS2024001',
    name: 'Aarav Sharma',
    department: 'Computer Science',
    email: 'aarav.sharma@college.edu',
    marks: 88.5,
  },
  {
    id: 'EC2024002',
    name: 'Priya Nair',
    department: 'Electronics',
    email: 'priya.nair@college.edu',
    marks: 92.0,
  },
  {
    id: 'DS2024004',
    name: 'Ananya Iyer',
    department: 'Data Science',
    email: 'ananya.iyer@college.edu',
    marks: 95.5,
  },
];

function App() {
  return (
    <main className="page">
      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Day 15 • Exercise 3</span>
          <h1>Reusable StudentCard Component</h1>
          <p>
            One component definition rendered multiple times with dynamic department
            accent colors and computed grade pills.
          </p>
        </header>

        <section className="cards-grid">
          <StudentCard student={featuredStudents[0]} />
          <StudentCard student={featuredStudents[1]} />
          <StudentCard student={featuredStudents[2]} />
        </section>
      </div>
    </main>
  );
}

export default App;
