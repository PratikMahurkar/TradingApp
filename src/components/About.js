// src/components/About.js
import React from "react";
import aboutImg from "../assets/about.us.photo.jpeg"; // your uploaded image

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Left side - Short Info */}
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Hi, I’m <strong>Umesh Chaudhari</strong>, also known as <strong>UK Trader</strong>.  
            I specialize in <strong>Stock Market Advisory, Financial Services, and Wealth Planning</strong>.  
            With years of trading experience, I help individuals achieve financial freedom through smart portfolio strategies.  
            I also conduct high-impact trading courses to fast-track learning within just 2 months.
          </p>
          <p>
            <em>“Your journey to financial independence starts here.”</em>
          </p>
        </div>

        {/* Right side - Image */}
        <div className="about-image">
          <img src={aboutImg} alt="Umesh Chaudhari" />
        </div>
      </div>
    </section>
  );
}
