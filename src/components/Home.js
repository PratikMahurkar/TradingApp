// src/components/Home.js
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faYoutube, faInstagram, faTelegram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { ReactTyped } from "react-typed";
import profilePic from "../assets/IMG_1298.JPG";

export default function Home() {
  return (
    <section id="home" className="home-section">
      <img src={profilePic} alt="Umesh Chaudhari" className="profile-pic" />

      <h2>
        <ReactTyped
          strings={[
            "Stock Market Advisor",
            "Financial Services",
            "Wealth Planning",
            
          ]}
          typeSpeed={60}
          backSpeed={30}
          loop
        />
      </h2>

      <p>
            "NSE • BSE • SIP • IPO || Helping You Build Smart Portfolios",
            "Guiding You Towards Financial Freedom",
      </p>
      <p>Market Pathshala ! </p>
      
      <div className="social-links">
  <a
    href="https://youtube.com/@uk_trader_01?si=QX8gTGcPCeKqTF9E"
    target="_blank"
    rel="noreferrer"
    style={{ color: "#FF0000" }} // YouTube red
  >
    <FontAwesomeIcon icon={faYoutube} />
  </a>

  <a
    href="https://www.instagram.com/uk.trader01?igsh=aWp4a3Q1OW5qbWpy"
    target="_blank"
    rel="noreferrer"
    style={{ color: "#E1306C" }} // Instagram pink
  >
    <FontAwesomeIcon icon={faInstagram} />
  </a>

  <a
    href="https://t.me/b0jTBx_CThwwNTU1"
    target="_blank"
    rel="noreferrer"
    style={{ color: "#0088CC" }} // Telegram blue
  >
    <FontAwesomeIcon icon={faTelegram} />
  </a>

  <a
    href="https://chat.whatsapp.com/KOBHdJa3xKq3aeFpQqLFL1?mode=ac_t"
    target="_blank"
    rel="noreferrer"
    style={{ color: "#25D366" }} // WhatsApp green
  >
    <FontAwesomeIcon icon={faWhatsapp} />
  </a>
</div>

     
    </section>
  );
}
