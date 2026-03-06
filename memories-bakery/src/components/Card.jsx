// src/components/Card.jsx
import React from "react";

const Card = ({ title, description, image, cta }) => {
  return (
    <div className="card bg-cream rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl">
      <img src={image} alt={title} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-serif mb-2">{title}</h3>
        <p className="text-brown mb-4">{description}</p>
        {cta && (
          <button className="px-5 py-2 rounded-full bg-gold text-white font-semibold transition hover:bg-yellow-500">
            {cta}
          </button>
        )}
      </div>
    </div>
  );
};

export default Card;
