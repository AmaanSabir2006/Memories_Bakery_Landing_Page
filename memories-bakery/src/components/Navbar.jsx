import React, { useState, useEffect } from "react";
// import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Story", id: "story" },
    { label: "Creations", id: "creations" },
    { label: "Experience", id: "experience" },
    { label: "Visit", id: "location" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background change on scroll
      setScrolled(window.scrollY > 50);

      // Active Section Detection
      const scrollPosition = window.scrollY + 150; // Offset for better detection
      navItems.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Offset for navbar height
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <a href="#home" onClick={(e) => scrollToSection(e, "home")} className="nav-logo">
          <span className="logo-main">MEMORIES</span>
          <span className="logo-sub">PATISSERIE DE LUXE</span>
        </a>

        <div className="nav-wrapper">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-cta">
          <button className="btn-nav-luxury" onClick={(e) => scrollToSection(e, "custom")}>
            <span className="dot"></span>
            RESERVE NOW
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;