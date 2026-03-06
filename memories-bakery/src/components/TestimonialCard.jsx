// src/components/TestimonialCard.jsx
import React from "react";

const TestimonialCard = ({ quote, name, occasion }) => {
  return (
    <div className="bg-cream rounded-3xl p-8 shadow-lg transition-all duration-500 hover:shadow-2xl">
      <p className="text-lg text-brown italic mb-6 leading-relaxed">
        “{quote}”
      </p>
      <div>
        <p className="font-serif text-xl">{name}</p>
        <p className="text-sm text-brown opacity-70">{occasion}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
