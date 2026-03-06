import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Story", id: "story" },
    { label: "Creations", id: "creations" },
    { label: "Experience", id: "experience" },
    { label: "Visit", id: "location" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const scrollPosition = window.scrollY + 150;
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
    setIsMenuOpen(false); // Close menu on click
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* 1. CSS IN JS - This handles the responsiveness and animations */}
      <style>{`
        .navbar-base {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          padding: 25px 0;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          background-color: transparent;
          font-family: 'Montserrat', sans-serif;
        }

        .navbar-scrolled {
          background-color: rgba(245, 243, 239, 0.98);
          padding: 15px 0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          backdrop-filter: blur(10px);
        }

        .nav-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-main {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: white;
          transition: 0.4s;
        }

        .navbar-scrolled .logo-main, .menu-active .logo-main {
          color: #3E2723;
        }

        .nav-wrapper {
          display: flex;
          align-items: center;
        }

        .nav-list {
          display: flex;
          list-style: none;
          gap: 32px;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          text-decoration: none;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: white;
          transition: 0.4s;
          position: relative;
        }

        .navbar-scrolled .nav-link {
          color: #3E2723;
        }

        .nav-link.active {
          color: #D4AF37 !important;
        }

        /* Responsive Hamburger Icon */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 6px;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 1001;
        }

        .hamburger span {
          width: 25px;
          height: 2px;
          background-color: white;
          transition: 0.4s;
        }

        .navbar-scrolled .hamburger span, .menu-active .hamburger span {
          background-color: #3E2723;
        }

        /* --- MOBILE MEDIA QUERY (The Heart of Responsiveness) --- */
        @media (max-width: 992px) {
          .hamburger { display: flex; }
          .nav-cta-desktop { display: none; }
          
          .nav-wrapper {
            position: fixed;
            top: 0;
            right: -100%;
            width: 100%;
            height: 100vh;
            background: #F5F3EF;
            transition: 0.5s ease-in-out;
            justify-content: center;
            align-items: center;
            z-index: 999;
          }

          .nav-wrapper.open {
            right: 0;
          }

          .nav-list {
            flex-direction: column;
            align-items: center;
            gap: 40px;
          }

          .nav-link {
            color: #3E2723;
            font-size: 1.2rem;
            font-family: 'Playfair Display', serif;
            text-transform: capitalize;
            font-style: italic;
          }

          /* Animated X for Hamburger */
          .hamburger.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
          .hamburger.active span:nth-child(2) { opacity: 0; }
          .hamburger.active span:nth-child(3) { transform: rotate(-45deg) translate(6px, -7px); }
        }

        .btn-nav-luxury {
          background: transparent;
          border: 1px solid #D4AF37;
          color: white;
          padding: 10px 24px;
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          transition: 0.4s;
        }

        .navbar-scrolled .btn-nav-luxury {
          color: #3E2723;
          border-color: #3E2723;
        }

        .btn-nav-luxury:hover {
          background: #D4AF37;
          color: white !important;
          border-color: #D4AF37;
        }
      `}</style>

      {/* 2. COMPONENT STRUCTURE */}
      <nav className={`navbar-base ${scrolled ? "navbar-scrolled" : ""} ${isMenuOpen ? "menu-active" : ""}`}>
        <div className="nav-container">
          
          <a href="#home" onClick={(e) => scrollToSection(e, "home")} style={{textDecoration: 'none'}}>
            <div style={{display: 'flex', flexDirection: 'column'}}>
              <span className="logo-main">MEMORIES</span>
              <span style={{fontSize: '0.6rem', color: '#D4AF37', letterSpacing: '0.2em', textTransform: 'uppercase'}}>Patisserie de Luxe</span>
            </div>
          </a>

          {/* Desktop Links & Mobile Drawer */}
          <div className={`nav-wrapper ${isMenuOpen ? "open" : ""}`}>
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
              {/* Visible only inside mobile menu */}
              <li style={{display: 'block'}} className="nav-cta-mobile">
                 <button className="btn-nav-luxury" style={{marginTop: '20px', display: window.innerWidth < 992 ? 'flex' : 'none'}}>
                   RESERVE NOW
                 </button>
              </li>
            </ul>
          </div>

          {/* Hamburger Toggle */}
          <button className={`hamburger ${isMenuOpen ? "active" : ""}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Desktop CTA */}
          <div className="nav-cta-desktop">
            <button className="btn-nav-luxury" onClick={(e) => scrollToSection(e, "custom")}>
              <div style={{width: '6px', height: '6px', background: '#D4AF37', borderRadius: '50%'}}></div>
              RESERVE NOW
            </button>
          </div>

        </div>
      </nav>
    </>
  );
};

export default Navbar;