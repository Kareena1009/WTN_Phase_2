import React from 'react';
import Header from './components/Header.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import Footer from './components/Footer.jsx';
import { students } from './data/students.js';

function App() {
  return (
    <div className="app-shell">
      <Header
        title="Campus Student Directory"
        subtitle="Modular UI built with Header, StudentList, StudentDetails, and Footer components."
      />
      <main className="container main-grid">
        <StudentList students={students} />
        <StudentDetails student={students[0]} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
