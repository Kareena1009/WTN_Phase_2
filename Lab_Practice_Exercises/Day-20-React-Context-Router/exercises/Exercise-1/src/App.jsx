import React, { useState } from 'react';
import Home from './pages/Home.jsx';
import Students from './pages/Students.jsx';
import Courses from './pages/Courses.jsx';
import About from './pages/About.jsx';

const PAGES = [
  { key: 'home', label: 'Home' },
  { key: 'students', label: 'Students' },
  { key: 'courses', label: 'Courses' },
  { key: 'about', label: 'About' },
];

export default function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'students': return <Students />;
      case 'courses': return <Courses />;
      case 'about': return <About />;
      default: return <Home />;
    }
  };

  return (
    <>
      <nav className="nav">
        <div className="brand">CampusPortal</div>
        <div className="nav-buttons">
          {PAGES.map((p) => (
            <button
              key={p.key}
              className={activePage === p.key ? 'active' : ''}
              onClick={() => setActivePage(p.key)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </nav>
      <main className="container">{renderPage()}</main>
    </>
  );
}
