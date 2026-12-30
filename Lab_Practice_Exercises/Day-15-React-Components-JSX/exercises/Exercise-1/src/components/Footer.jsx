import React from 'react';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {year} Wipro TalentNext Full-Stack Practice</span>
        <span>Built with React 18 &amp; Vite</span>
      </div>
    </footer>
  );
}

export default Footer;
