import React from "react";
import "./Navbar.css";

const Navbar = () => (
  <nav className="navbar">
    <div className="logo">EZ Films</div>
    <ul className="nav-links">
      <li><a href="#hero">Home</a></li>
      <li><a href="#about-team">Team</a></li>
      <li><a href="#about-us">About</a></li>
      <li><a href="#services">Services</a></li>
      <li><a href="#portfolio">Portfolio</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
);

export default Navbar;
