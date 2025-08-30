import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero" id="hero">
      <div>
        <h2 className="hero-title">Freshly Baked Everyday</h2>
        <p className="hero-subtitle">Delicious breads, pastries, and cakes just for you!</p>
        <button className="hero-btn" onClick={() => navigate("/order")}>
          Order Now
        </button>
      </div>
    </section>
  );
}

export default Hero;
