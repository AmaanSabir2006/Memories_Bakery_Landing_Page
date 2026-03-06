import React from "react";

const Footer = () => {
  return (
    <footer className="bg-brown-dark text-cream pt-20 pb-10 px-6 md:px-16 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <div className="font-serif text-3xl font-bold text-white mb-2">
                <span className="text-gold">M</span>EMORIES
              </div>
              <div className="text-gold-light text-sm font-medium tracking-widest uppercase">
                BAKERY & PATISSERIE
              </div>
            </div>
            
            <p className="text-cream/80 leading-relaxed max-w-xs">
              Where flavors awaken emotions,  
              and every bite becomes a cherished memory.
            </p>
            
            {/* Newsletter */}
            <div className="pt-6">
              <div className="text-white font-medium mb-4">Join Our Newsletter</div>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-3 bg-brown/30 border border-brown-light/30 rounded-lg text-white placeholder-cream/50 focus:outline-none focus:border-gold"
                />
                <button className="px-6 bg-gold text-white font-semibold rounded-lg hover:bg-gold-dark transition-colors">
                  →
                </button>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-8 pb-4 border-b border-brown-light/30">
              Explore
            </h4>
            <ul className="space-y-4">
              {['Home', 'Our Story', 'Menu', 'Celebrations', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-cream/80 hover:text-gold transition-colors flex items-center gap-3 group"
                  >
                    <span className="w-1 h-1 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-8 pb-4 border-b border-brown-light/30">
              Visit Us
            </h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brown/40 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-medium mb-1">Our Bakery</div>
                  <p className="text-cream/70 text-sm leading-relaxed">
                    H833+M4H Shamnagar Rd<br />
                    Block B New Chauburji Park<br />
                    Lahore, 54000
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brown/40 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-medium mb-1">Opening Hours</div>
                  <p className="text-cream/70 text-sm">
                    Monday – Sunday<br />
                    9:00 AM – 11:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Social & Awards */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-8 pb-4 border-b border-brown-light/30">
              Connect
            </h4>
            <div className="space-y-8">
              {/* Social Media */}
              <div className="space-y-4">
                <div className="flex gap-4">
                  {['Instagram', 'Facebook', 'Twitter', 'YouTube'].map((platform) => (
                    <a 
                      key={platform}
                      href="#" 
                      className="w-12 h-12 bg-brown/40 rounded-lg flex items-center justify-center hover:bg-gold hover:text-brown-dark transition-all group"
                    >
                      <span className="font-medium group-hover:scale-110 transition-transform">{platform.charAt(0)}</span>
                    </a>
                  ))}
                </div>
              </div>
              
              {/* Awards */}
              <div className="pt-6 border-t border-brown-light/30">
                <div className="text-gold text-sm font-semibold mb-3 uppercase tracking-widest">Awards & Recognition</div>
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-serif font-bold text-white/90">5★</div>
                  <div className="text-sm text-cream/70">
                    Rated "Best Bakery 2023"<br />
                    Gourmet Excellence Award
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-10 border-t border-brown-light/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-cream/60 text-sm">
              © {new Date().getFullYear()} MEMORIES Bakery & Patisserie. All rights reserved.
            </div>
            
            <div className="flex items-center gap-8 text-sm">
              <a href="#" className="text-cream/60 hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="text-cream/60 hover:text-gold transition-colors">Terms of Service</a>
              <a href="#" className="text-cream/60 hover:text-gold transition-colors">Sitemap</a>
            </div>
            
            <div className="text-cream/60 text-sm">
              Crafted with ❤️ in Lahore
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;