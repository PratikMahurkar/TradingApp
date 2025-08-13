// src/components/Footer.js
import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© {new Date().getFullYear()} UK Trading. All rights reserved.</p>
        <p>
          Designed & Developed by <span className="highlight">Pratik Mahurkar</span>
        </p>
      </div>
    </footer>
  );
}
