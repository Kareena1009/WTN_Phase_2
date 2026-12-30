import React from 'react';

function Header({ totalCount }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div>
          <span className="eyebrow">Day 15 • Exercise 2</span>
          <h1>Interactive Student Explorer</h1>
          <p className="header-subtitle">
            Composing Header, StudentList, StudentDetails, and Footer inside App.jsx.
          </p>
        </div>
        <span className="header-badge">{totalCount} Active Records</span>
      </div>
    </header>
  );
}

export default Header;
