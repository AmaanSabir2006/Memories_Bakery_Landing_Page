// src/pages/Home.jsx
import React from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import Hero from "../sections/Hero";
import BrandStory from "../sections/BrandStory";
import SignatureCreations from "../sections/SignatureCreations";
import WhyMemories from "../sections/WhyMemories";
import CustomOrders from "../sections/CustomOrders";
import Experience from "../sections/Experience";
import Testimonials from "../sections/Testimonials";
import Location from "../sections/Location";

const Home = () => {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <BrandStory />
        <SignatureCreations />
        <WhyMemories />
        <CustomOrders />
        <Experience />
        <Testimonials />
        <Location />
      </main>

      <Footer />
    </>
  );
};

export default Home;
