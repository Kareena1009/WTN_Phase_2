import React, { useState } from 'react';
import Header from './components/Header.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import Footer from './components/Footer.jsx';
import { students } from './data/students.js';

function App() {
  const [selectedId, setSelectedId] = useState(students[0].id);
  const selectedStudent = students.find((s) => s.id === selectedId);

  return (
    <div className="app-shell">
      <Header totalCount={students.length} />
      <main className="container workspace">
        <StudentList
          students={students}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <StudentDetails student={selectedStudent} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
