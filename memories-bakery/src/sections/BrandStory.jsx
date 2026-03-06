import React from "react";

const BrandStory = () => {
  return (
    <section className="py-24 px-6 md:px-16 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="space-y-8">
            {/* Section Title */}
            <div>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-brown-dark mb-6">
                Every Flavor<br />
                <span className="text-gold">Tells a Story</span>
              </h2>
              
              <div className="w-20 h-1 bg-gradient-to-r from-gold to-gold-light rounded-full mb-10"></div>
            </div>
            
            {/* Paragraphs */}
            <div className="space-y-6">
              <p className="text-lg md:text-xl text-brown leading-relaxed">
                At <span className="font-semibold text-brown-dark">MEMORIES</span>, our bakery is more than just a place for desserts. 
                It is where the aroma of freshly baked bread evokes childhood memories, 
                where each cake is crafted with love, and every bite invites you to relive 
                moments of joy, celebration, and togetherness.
              </p>
              
              <p className="text-lg md:text-xl text-brown leading-relaxed">
                Our bakers blend tradition with modern craftsmanship,  
                turning simple ingredients into experiences that linger in your heart 
                long after the last bite.
              </p>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-brown/10">
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-gold mb-2">25+</div>
                <div className="text-sm text-brown font-medium">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-gold mb-2">10K+</div>
                <div className="text-sm text-brown font-medium">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-gold mb-2">50+</div>
                <div className="text-sm text-brown font-medium">Signature Recipes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-gold mb-2">5★</div>
                <div className="text-sm text-brown font-medium">Customer Rating</div>
              </div>
            </div>
          </div>
          
          {/* Image */}
          {/* Image Section - Fixed Alignment */}
<div className="relative">
  {/* 1. The Image "Frame" - This handles the zoom effect without clipping the badge */}
  <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl border-4 border-white">
    <img
      src="https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg"
      alt="MEMORIES Bakery interior"
      className="w-full h-[500px] md:h-[600px] object-cover transform hover:scale-105 transition-transform duration-700"
    />
  </div>

  {/* 2. Decorative Glows - Placed behind everything */}
  <div className="absolute -top-10 -right-10 w-48 h-48 bg-gold/20 rounded-full blur-3xl -z-10"></div>
  <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brown/10 rounded-full blur-3xl -z-10"></div>

  {/* 3. Floating Badge - Moved outside the overflow-hidden div */}
  <div className="absolute -bottom-28 -right-4 md:right-10 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-gold/20 transform hover:-translate-y-2 transition-transform duration-300">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
        <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="whitespace-nowrap">
        <div className="font-serif font-bold text-brown-dark">Since 1998</div>
        <div className="text-xs text-brown uppercase tracking-wider">Family Tradition</div>
      </div>
    </div>
  </div>
</div>
          
        </div>
      </div>
    </section>
  );
};

export default BrandStory;