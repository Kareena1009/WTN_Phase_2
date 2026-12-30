import React from 'react';

function Header({ title, subtitle }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div>
          <span className="eyebrow">Day 15 • Exercise 1</span>
          <h1>{title}</h1>
          <p className="header-subtitle">{subtitle}</p>
        </div>
        <span className="header-badge">4 Modular Components</span>
      </div>
    </header>
  );
}

export default Header;
