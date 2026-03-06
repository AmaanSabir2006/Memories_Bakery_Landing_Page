import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import BrandStory from "./sections/BrandStory";
import SignatureCreations from "./sections/SignatureCreations";
import WhyMemories from "./sections/WhyMemories";
import CustomOrders from "./sections/CustomOrders";
import Experience from "./sections/Experience";
import Testimonials from "./sections/Testimonials";
import Location from "./sections/Location";
import "./App.css";
import Footer from "./components/Footer";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    // Handle scroll for back-to-top button
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      {/* Loading Animation */}
      {isLoading && (
        <div className="page-loader">
          <div className="loader-content">
            <div className="loader-logo">M</div>
            <p className="loader-text">Loading Sweet Memories...</p>
          </div>
        </div>
      )}

      <Navbar />
      
      {/* Main Content */}
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="story" className="section bg-cream">
          <BrandStory />
        </section>
        
        <section id="creations" className="section bg-white">
          <SignatureCreations />
        </section>
        
        <section id="why" className="section bg-cream">
          <WhyMemories />
        </section>
        
        <section id="custom" className="section bg-white">
          <CustomOrders />
        </section>
        
        <section id="experience" className="section bg-cream">
          <Experience />
        </section>
        
        <section id="testimonials" className="section bg-white">
          <Testimonials />
        </section>
        
        <section id="location" className="section bg-cream">
          <Location />
        </section>
      </main>
      
      <Footer />

      {/* Back to Top Button */}
      <button 
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
      >
        ↑
      </button>
    </div>
  );
}

export default App;