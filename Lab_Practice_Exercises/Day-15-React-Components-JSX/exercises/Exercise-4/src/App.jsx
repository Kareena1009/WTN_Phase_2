import React from 'react';
import Header from './components/Header.jsx';
import StatsBar from './components/StatsBar.jsx';
import StudentList from './components/StudentList.jsx';
import Footer from './components/Footer.jsx';
import { students } from './data/students.js';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="container main-content">
        <StatsBar students={students} />
        <StudentList students={students} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
