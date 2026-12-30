import React from 'react';

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div>
          <span className="eyebrow">Day 15 • Exercise 4</span>
          <h1>Student Cohort Dashboard</h1>
          <p className="header-subtitle">
            Displaying 5 student records via component composition, .map(), and key props.
          </p>
        </div>
        <span className="header-pill">Cohort 2024</span>
      </div>
    </header>
  );
}

export default Header;
