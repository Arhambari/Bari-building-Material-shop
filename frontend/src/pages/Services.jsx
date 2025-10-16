import React from "react";
import { Link } from "react-router-dom";
import "../styles/Services.css";

function Services() {
  return (
    <div className="services-container">
      <h1>Our Services</h1>
      <div className="service-cards">
        <Link to="/calculator" className="service-card">🧮 Calculator</Link>
        <Link to="/loan" className="service-card">💰 Loan</Link>
        <Link to="/records" className="service-card">📋 Records</Link>
      </div>
    </div>
  );
}

export default Services;
