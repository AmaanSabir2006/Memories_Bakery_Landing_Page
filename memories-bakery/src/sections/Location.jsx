import React, { useState } from "react";

const Location = () => {
  const [showDirections, setShowDirections] = useState(false);

  // WhatsApp details
  const whatsappNumber = "+923001234567";
  const whatsappMessage = "Hello MEMORIES Bakery! I'd like to place an order or inquire about your services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Phone number
  const phoneNumber = "+92421234567";

  // Delivery areas
  const deliveryAreas = [
    "Gulberg", "Defence", "Model Town", "Cantt",
    "Johar Town", "Garden Town", "Faisal Town", "Wapda Town",
    "Shadman", "Lahore Cantt", "DHA", "Bahria Town"
  ];

  const features = [
    { icon: "🚗", label: "Valet Parking", desc: "Complimentary service" },
    { icon: "📶", label: "Private WiFi", desc: "Secure & fast" },
    { icon: "👨‍👩‍👧‍👦", label: "Family Lounge", desc: "Children’s corner" },
    { icon: "🎉", label: "Private Events", desc: "Tailored celebrations" },
    { icon: "🥡", label: "Gourmet Takeaway", desc: "Curated packaging" },
    { icon: "🚚", label: "White‑Glove Delivery", desc: "Same‑day service" }
  ];

  const openingHours = [
    { day: "Monday – Friday", hours: "9:00 – 23:00" },
    { day: "Saturday", hours: "8:00 – 24:00" },
    { day: "Sunday", hours: "8:00 – 24:00" }
  ];

  return (
    <section id="location" className="location">
      <div className="container">
        {/* Section Header – Pure Elegance */}
        <div className="location__header">
          <span className="location__tag">— Visit our atelier</span>
          <h2 className="location__title">
            Experience <span className="text-gold">MEMORIES</span>
          </h2>
          <p className="location__subtitle">
            Step into a world where artistry meets aroma. Our patisserie is a sanctuary of taste,
            nestled in the heart of Lahore.
          </p>
        </div>

        {/* Main Grid – Balanced & Airy */}
        <div className="location__grid">
          
          {/* Left Column – Info Card (Minimalist Luxury) */}
          <div className="location__card">
            <div className="location__card-header">
              <span className="location__card-icon">🥐</span>
              <div>
                <h3 className="location__card-title">The Atelier</h3>
                <p className="location__card-subtitle">Where magic is baked daily</p>
              </div>
            </div>

            <div className="location__address">
              <span className="location__section-label">📍 Address</span>
              <address className="location__address-detail">
                <strong>MEMORIES Bakery & Patisserie</strong><br />
                H833+M4H Shamnagar Road,<br />
                Block B, New Chauburji Park,<br />
                Lahore, Punjab 54000<br />
                Pakistan
              </address>
            </div>

            <div className="location__hours">
              <span className="location__section-label">⏰ Opening hours</span>
              <div className="location__hours-list">
                {openingHours.map((item, index) => (
                  <div key={index} className="location__hour-item">
                    <span className="location__day">{item.day}</span>
                    <span className="location__time">{item.hours}</span>
                  </div>
                ))}
              </div>
              <p className="location__hours-note">
                Last orders 30min before closing
              </p>
            </div>

            <div className="location__contact">
              <span className="location__section-label">📞 Contact</span>
              <div className="location__contact-buttons">
                <a href={`tel:${phoneNumber}`} className="location__contact-link location__contact-link--phone">
                  <span className="location__contact-icon">📞</span>
                  <div>
                    <span className="location__contact-label">Call us</span>
                    <span className="location__contact-value">{phoneNumber}</span>
                  </div>
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="location__contact-link location__contact-link--whatsapp">
                  <span className="location__contact-icon">💬</span>
                  <div>
                    <span className="location__contact-label">WhatsApp</span>
                    <span className="location__contact-value">Instant reply</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column – Map & Landmarks */}
          <div className="location__right">
            
            {/* Map – Elevated */}
            <div className="location__map-wrapper">
              <div className="location__map-header">
                <h4>Find us</h4>
                <button
                  className="location__directions-toggle"
                  onClick={() => setShowDirections(!showDirections)}
                >
                  {showDirections ? "Hide directions" : "Get directions"}
                </button>
              </div>
              <div className="location__map-container">
                <iframe
                  title="MEMORIES Bakery Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.225424902755!2d74.30801531549496!3d31.464671956684633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391903d4d940f12b%3A0xdb8c83f6699d5226!2sNew%20Chaburji%20Park%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1647254116585!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="location__map"
                ></iframe>

                {/* Directions Panel – Glide in */}
                <div className={`location__directions-panel ${showDirections ? "location__directions-panel--active" : ""}`}>
                  <div className="location__directions-header">
                    <h5>How to arrive</h5>
                    <button
                      className="location__directions-close"
                      onClick={() => setShowDirections(false)}
                      aria-label="Close directions"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="location__directions-content">
                    <div className="location__direction">
                      <span className="location__direction-icon">🚗</span>
                      <div>
                        <p className="location__direction-title">By car</p>
                        <p className="location__direction-desc">15 min via Jail Road from Liberty</p>
                      </div>
                    </div>
                    <div className="location__direction">
                      <span className="location__direction-icon">🚕</span>
                      <div>
                        <p className="location__direction-title">Ride‑share</p>
                        <p className="location__direction-desc">Uber/Careem: “MEMORIES Chuburji”</p>
                      </div>
                    </div>
                    <div className="location__direction">
                      <span className="location__direction-icon">🚌</span>
                      <div>
                        <p className="location__direction-title">Public transport</p>
                        <p className="location__direction-desc">Chuburji Chowk – 2 min walk</p>
                      </div>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/maps?q=MEMORIES+Bakery+Chuburji+Lahore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="location__directions-cta"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Landmarks – Refined */}
            <div className="location__landmarks">
              <h4 className="location__landmarks-title">Nearby landmarks</h4>
              <div className="location__landmarks-grid">
                <div className="location__landmark">
                  <span className="location__landmark-icon">🏛️</span>
                  <div>
                    <p className="location__landmark-name">Lahore Fort</p>
                    <p className="location__landmark-distance">2.5 km · 8 min</p>
                  </div>
                </div>
                <div className="location__landmark">
                  <span className="location__landmark-icon">🕌</span>
                  <div>
                    <p className="location__landmark-name">Badshahi Mosque</p>
                    <p className="location__landmark-distance">3 km · 10 min</p>
                  </div>
                </div>
                <div className="location__landmark">
                  <span className="location__landmark-icon">🏞️</span>
                  <div>
                    <p className="location__landmark-name">Chauburji Park</p>
                    <p className="location__landmark-distance">100 m · 2 min</p>
                  </div>
                </div>
                <div className="location__landmark">
                  <span className="location__landmark-icon">🛍️</span>
                  <div>
                    <p className="location__landmark-name">Liberty Market</p>
                    <p className="location__landmark-distance">4 km · 15 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery CTA – Ultra‑luxury */}
        <div className="location__delivery">
          <div className="location__delivery-content">
            <span className="location__delivery-icon">🍰</span>
            <div>
              <h3 className="location__delivery-title">At‑home indulgence</h3>
              <p className="location__delivery-text">
                Our white‑glove delivery brings the patisserie to your door.
                Fresh, curated, and on time.
              </p>
              <div className="location__delivery-tags">
                {deliveryAreas.map((area, idx) => (
                  <span key={idx} className="location__delivery-tag">{area}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="location__delivery-actions">
            <a href="#order" className="location__delivery-btn location__delivery-btn--primary">
              Order online
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="location__delivery-btn location__delivery-btn--whatsapp">
              <span>💬</span> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;