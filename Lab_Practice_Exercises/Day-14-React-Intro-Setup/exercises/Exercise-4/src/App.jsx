import React from 'react';
import Welcome from './components/Welcome.jsx';

const studentProfile = {
  id: 'CS2024001',
  name: 'Aarav Sharma',
  department: 'Computer Science',
  email: 'aarav.sharma@college.edu',
  marks: 88.5,
  semester: 'Semester 5',
  status: 'Active',
};

function App() {
  return (
    <main className="page">
      <div className="container">
        <header className="top-bar">
          <span className="course-tag">Day 14 • Exercise 4</span>
          <span className="course-subtitle">Custom Welcome Component</span>
        </header>
        <Welcome student={studentProfile} />
      </div>
    </main>
  );
}

export default App;
