import React from 'react';
import './style.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h1>Basti Ki Pathshala</h1>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#volunteer">Volunteer</a></li>
        <li><a href="#about">About Us</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;

