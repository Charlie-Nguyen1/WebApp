import React from "react";
import './services.css';

function Services() {
  return (
    <div className="services">
      <h1>My Services</h1>
      <div className="service">
        <img src="/public/webpage.png" alt="Web Development" />
        <h2>Web Development</h2>
        <p>Building a small website relating to restaurant</p>
      </div>
    </div>
  );
}

export default Services;
