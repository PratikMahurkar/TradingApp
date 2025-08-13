import React, { useState } from "react";
import logo from "../assets/file_00000000997461fd892131c5e3c6e728 (1).png"; // adjust path if needed


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <img src={logo} alt="Logo" className="navbar-logo" />

        <div className={`nav-menu ${isOpen ? "open" : ""}`}>
          <a href="#home" className="nav-item" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="nav-item" onClick={() => setIsOpen(false)}>About</a>
          <a href="#services" className="nav-item" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#contact" className="nav-item" onClick={() => setIsOpen(false)}>Contact</a>
        </div>

        <div className="nav-icon" onClick={toggleMenu}>
          {/* Hamburger icon */}
          <div className={`hamburger ${isOpen ? "open" : ""}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </nav>
  );
}
