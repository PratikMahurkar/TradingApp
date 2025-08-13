// src/components/Services.js
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserTie, faChartLine, faCoins, faChalkboardTeacher } from "@fortawesome/free-solid-svg-icons";

export default function Services() {
  const services = [
    {
      title: "One-on-One Mentoring",
      description: "Personal guidance tailored to your portfolio and trading style.",
      icon: faUserTie,
      color: "#0072ff"
    },
    {
      title: "Trading Signals",
      description: "Live alerts with entry and exit points to maximize your profits.",
      icon: faChartLine,
      color: "#28a745"
    },
    {
      title: "Investment Planning",
      description: "Long-term wealth strategies for NSE, BSE, SIP, and IPO investments.",
      icon: faCoins,
      color: "#f39c12"
    },
    {
      title: "Workshops",
      description: "Interactive group training sessions for all levels of traders.",
      icon: faChalkboardTeacher,
      color: "#e74c3c"
    }
  ];

  return (
    <section id="services" className="services-section">
      <h2 className="services-heading">Our Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <FontAwesomeIcon icon={service.icon} className="service-icon" style={{ color: service.color }} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
