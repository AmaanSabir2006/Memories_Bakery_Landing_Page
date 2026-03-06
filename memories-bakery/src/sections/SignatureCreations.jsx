// src/sections/SignatureCreations.jsx
import React from "react";
import Card from "../components/Card";
import { products } from "../data/products";

const SignatureCreations = () => {
  return (
    <section className="signature-creations py-24 px-6 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Signature Creations</h2>
        <p className="text-lg md:text-xl text-brown">
          Each creation at MEMORIES is a story — a blend of tradition, craftsmanship,  
          and indulgence that leaves an unforgettable taste of joy.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((item, index) => (
          <Card
            key={index}
            title={item.name}
            description={item.description}
            image={item.image}
            cta={item.cta}
          />
        ))}
      </div>
    </section>
  );
};

export default SignatureCreations;
