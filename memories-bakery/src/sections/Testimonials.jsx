// src/sections/Testimonials.jsx
import React from "react";
import TestimonialCard from "../components/TestimonialCard";
import { testimonials } from "../data/testimonials";

const Testimonials = () => {
  return (
    <section className="testimonials py-28 px-6 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            What Our Customers Feel
          </h2>
          <p className="text-lg md:text-xl text-brown max-w-3xl mx-auto">
            Every review is a story.  
            Every story is a moment shared with MEMORIES.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((item, index) => (
            <TestimonialCard
              key={index}
              quote={item.quote}
              name={item.name}
              occasion={item.occasion}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
