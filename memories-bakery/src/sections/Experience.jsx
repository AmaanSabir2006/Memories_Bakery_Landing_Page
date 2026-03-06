// src/sections/Experience.jsx
import React from "react";

const Experience = () => {
  return (
    <section className="experience py-28 px-6 md:px-16 bg-cream">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Step Into the World of MEMORIES
          </h2>
          <p className="text-lg md:text-xl text-brown max-w-3xl mx-auto">
            A place where warmth greets you at the door, 
            the scent of fresh baking fills the air, 
            and every smile makes you feel at home.
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="overflow-hidden rounded-3xl shadow-xl group">
            <img
  src="https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg"
  alt="Warm bakery interior"
  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
/>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-xl group md:mt-12">
           <img
  src="https://images.pexels.com/photos/2067400/pexels-photo-2067400.jpeg"
  alt="Baker crafting pastries"
  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
/>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-xl group">
           <img
  src="https://images.pexels.com/photos/236887/pexels-photo-236887.jpeg"
  alt="Happy customers at MEMORIES"
  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-700"
/>
          </div>

        </div>

        {/* Closing Copy */}
        <div className="text-center mt-20">
          <p className="text-xl md:text-2xl font-serif text-brown max-w-4xl mx-auto">
            MEMORIES is not just where desserts are made —  
            it’s where moments are shared, stories are told,  
            and time slows down, just a little.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Experience;
