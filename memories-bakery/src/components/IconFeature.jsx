// src/components/IconFeature.jsx
import React from "react";

const IconFeature = ({ icon, title, description }) => {
  return (
    <div className="feature flex flex-col items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transform transition-all duration-500 hover:scale-105">
      <img src={icon} alt={title} className="w-16 h-16 mb-4" />
      <h3 className="text-xl font-serif mb-2">{title}</h3>
      <p className="text-brown text-sm">{description}</p>
    </div>
  );
};

export default IconFeature;
