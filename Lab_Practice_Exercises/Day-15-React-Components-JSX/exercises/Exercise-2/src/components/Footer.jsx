import React from 'react';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Wipro TalentNext Full-Stack Practice</span>
        <span>Day 15 • Component Composition</span>
      </div>
    </footer>
  );
}

export default Footer;
