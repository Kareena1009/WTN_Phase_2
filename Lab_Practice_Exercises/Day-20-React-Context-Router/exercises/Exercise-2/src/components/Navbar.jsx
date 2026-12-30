import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;

export default function Navbar() {
  return (
    <nav className="nav">
      <Link to="/" className="brand">CampusRouter</Link>
      <div className="nav-links">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/students" className={linkClass}>Students</NavLink>
        <NavLink to="/courses" className={linkClass}>Courses</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/non-existent-page" className={linkClass}>Test 404</NavLink>
      </div>
    </nav>
  );
}
