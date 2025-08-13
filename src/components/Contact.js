// src/components/Contact.js
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faYoutube, faInstagram, faTelegram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-heading">Get In Touch</h2>

      <div className="contact-info">
        <p>
          <FontAwesomeIcon icon={faEnvelope} />{" "}
          <a href="mailto:youremail@example.com"> uchaudhari2018@gmail.com</a>
        </p>
        <p>
          <FontAwesomeIcon icon={faPhone} />{" "}
          <a href="tel:+911234567890"> +91 8830175883</a>
        </p>
      </div>

      <div className="social-links">
        <a href="https://youtube.com/@uk_trader_01?si=QX8gTGcPCeKqTF9E" target="_blank" rel="noreferrer" style={{ color: "#FF0000" }}>
          <FontAwesomeIcon icon={faYoutube} />
        </a>
        <a href="https://t.me/b0jTBx_CThwwNTU1" target="_blank" rel="noreferrer" style={{ color: "#0088CC" }}>
          <FontAwesomeIcon icon={faTelegram} />
        </a>
        <a href="https://www.instagram.com/uk.trader01?igsh=aWp4a3Q1OW5qbWpy" target="_blank" rel="noreferrer" style={{ color: "#E1306C" }}>
          <FontAwesomeIcon icon={faInstagram} />
        </a>
        <a href="https://wa.me/9307147449" target="_blank" rel="noreferrer" style={{ color: "#25D366" }}>
          <FontAwesomeIcon icon={faWhatsapp} />
        </a>
      </div>
    </section>
  );
}
