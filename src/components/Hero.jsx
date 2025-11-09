import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-left">
        <img src="/mandala.png" alt="Mandala" className="mandala-bg" />
        <img src="/logo.png" alt="V Films Logo" className="hero-logo" />
      </div>

      <div className="hero-right">
        <h1 className="hero-title">
          Varnan is where stories find <br /> their voice and form
        </h1>

        <h2 className="hero-subtitle">Films · Brands · Art</h2>

        <p className="hero-desc">
          Since 2009, V’s been telling stories – stories of people, their
          journeys, and the places that shape them. Some begin in polished
          boardrooms, others in humble village squares. But every story starts
          the same way – by listening with intention. V believes it takes trust,
          patience, and an eye for the unseen to capture what truly matters. V
          doesn’t just tell stories – V honors them.
        </p>
      </div>
    </section>
  );
};

export default Hero;
