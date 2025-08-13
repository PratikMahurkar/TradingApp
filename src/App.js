// src/App.js
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import TradingApps from "./components/TradingApps";
import Footer from "./components/Footer";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <Home />
      <TradingApps />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
