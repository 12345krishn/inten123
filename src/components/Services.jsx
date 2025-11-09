import React from "react";
import "./Sections.css";

const Services = () => (
  <section id="services" className="section">
    <h2>Our Services</h2>
    <div className="grid">
      <div className="card">
        <h3>Film Production</h3>
        <p>From concept to post-production, we bring stories to life on screen.</p>
      </div>
      <div className="card">
        <h3>Ad Films</h3>
        <p>Engaging commercials crafted for impact and audience connection.</p>
      </div>
      <div className="card">
        <h3>Event Shoots</h3>
        <p>Capturing unforgettable live moments with cinematic quality.</p>
      </div>
    </div>
  </section>
);

export default Services;
