import React from "react";
// import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      {/* Background with Grain & Motion */}
      <div className="hero-overlay"></div>
      <div className="grain-texture"></div>

      {/* Side Decorative Text (Vertical) */}
      <div className="hero-side-text">ARTISANAL PATISSERIE</div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-tagline-wrapper">
            <span className="line"></span>
            <span className="hero-tagline">ESTABLISHED 1998</span>
            <span className="line"></span>
          </div>

          <h1 className="hero-heading">
            <span className="text-reveal">Where Every <span className="italic-gold">Bite</span></span>
            <span className="text-reveal-delay">Becomes a <span className="outline-text">Memory</span></span>
          </h1>

          <p className="hero-subtitle">
            Indulge in artisanal creations where tradition meets innovation. 
            A symphony of flavors crafted for the most discerning palates.
          </p>

          <div className="hero-actions">
            <button className="btn-luxury">
              <span className="btn-text">EXPLORE THE COLLECTION</span>
              <span className="btn-circle"></span>
            </button>
            <button className="btn-ghost">OUR STORY</button>
          </div>
        </div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="hero-visual-element">
        <div className="glass-card">
          <span className="glass-label">NEXT LEVEL FLAVOR</span>
          <span className="glass-value">100% Organic</span>
        </div>
      </div>

      {/* Scroll Discovery */}
      <div className="scroll-wrapper">
        <div className="scroll-line"></div>
        <span className="scroll-text">DISCOVER MORE</span>
      </div>
    </section>
  );
};

export default Hero;