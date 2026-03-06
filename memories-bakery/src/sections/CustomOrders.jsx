// src/sections/CustomOrders.jsx
import React from "react";
import Button from "../components/Button";

// Update the orders array:
const orders = [
  {
    title: "Weddings",
    description:
      "Celebrate love with bespoke cakes and desserts designed for your unforgettable day.",
    image: "https://images.pexels.com/photos/5591712/pexels-photo-5591712.jpeg"
  },
  {
    title: "Birthdays",
    description:
      "Make every birthday magical with personalized cakes that delight and surprise.",
    image: "https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg"
  },
  {
    title: "Corporate Events",
    description:
      "Impress clients and colleagues with elegantly crafted treats for any corporate occasion.",
    image: "https://images.pexels.com/photos/106343/pexels-photo-106343.jpeg"
  },
  {
    title: "Personalized Cakes",
    description:
      "Tailored to your vision — from intricate designs to favorite flavors, every detail matters.",
    image: "https://images.pexels.com/photos/1120464/pexels-photo-1120464.jpeg"
  }
];

const CustomOrders = () => {
  return (
    <section className="custom-orders py-24 px-6 md:px-16 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Create Your Perfect Memory</h2>
        <p className="text-lg md:text-xl text-brown">
          MEMORIES is your partner in crafting unforgettable celebrations.  
          From intimate birthdays to grand weddings, our creations are designed to delight.
        </p>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {orders.map((order, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center bg-cream rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105"
          >
            {/* Image */}
            <div className="md:w-1/2">
              <img
                src={order.image}
                alt={order.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Text */}
            <div className="md:w-1/2 p-8 flex flex-col justify-center text-center md:text-left">
              <h3 className="text-2xl font-serif mb-4">{order.title}</h3>
              <p className="text-brown mb-6">{order.description}</p>
              <div className="flex justify-center md:justify-start gap-4">
                <Button text="Inquire Now" variant="primary" />
                <Button text="Book Your Custom Cake" variant="secondary" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomOrders;
