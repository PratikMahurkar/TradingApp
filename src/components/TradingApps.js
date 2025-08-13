// src/components/TradingApps.js
import React from "react";
import growwLogo from "../assets/grow.jfif";
import coinswitchLogo from "../assets/coin.png";
import deltaexchangeLogo from "../assets/WhatsApp Image 2025-08-12 at 12.29.59 PM.jpeg";

export default function TradingApps() {
  const apps = [
    {
      name: "Groww",
      img: growwLogo,
      link: "https://app.groww.in/v3cO/6dr92dfn", // Replace with your Groww account link
    },
    {
      name: "CoinSwitch",
      img: coinswitchLogo,
      link: "https://coinswitch.co/in/refer?tag=tmj1U", // Replace with your CoinSwitch account link
    },
    {
      name: "Delta Exchange",
      img: deltaexchangeLogo,
      link: "https://www.delta.exchange/?code=VTDCHH", // Replace with your Delta Exchange account link
    },
  ];

  return (
    <section id="apps" className="apps-section">
      <h2>Trading Apps I Use</h2>
      <div className="apps-grid">
        {apps.map((app, index) => (
          <a
            key={index}
            href={app.link}
            target="_blank"
            rel="noreferrer"
            className="app-card"
          >
            <img src={app.img} alt={app.name} className="app-logo" />
            <p>{app.name}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
