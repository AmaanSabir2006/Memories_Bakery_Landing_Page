// src/components/Button.jsx
import React from "react";

const Button = ({ text, variant }) => {
  const baseStyles =
    "px-6 py-3 rounded-full font-semibold transition-all duration-300";
  const variants = {
    primary: "bg-gold text-white hover:bg-yellow-500",
    secondary: "border border-white text-white hover:bg-white hover:text-brown",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]}`}>
      {text}
    </button>
  );
};

export default Button;
