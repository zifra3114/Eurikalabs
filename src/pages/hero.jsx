import React from "react";
import "../App.css";
import heroImg from "../assets/hero.webp"; 

function Hero() {
  return (
    <section
      className="hero-rect"
      style={{ backgroundImage: `url(${heroImg})` }} 
    >
      <div className="hero-overlay"></div>
      <div className="hero-overlay2"></div>

      <div className="hero-content" data-aos="fade-down">
        <h1>
          Where Ideas Are <br />
          Discovered, <br />
          <span className="span">Refined</span>, and Engineered <b></b>
        </h1>

        <p>A premium creative lab for brands that demand excellenc</p>

        <button className="hero-btn">Start Your Project →</button>

        <div className="scroll-indicator">
          <span className="wheel"></span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
