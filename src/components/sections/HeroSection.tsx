import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroImage from "../../assets/ResortHeroSection.jpg";

const HeroSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
<section className="relative rounded-3xl min-h-[75vh] flex items-center justify-center overflow-hidden px-6 py-16 md:px-10">
      <div
        className="absolute  inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${HeroImage})`,
          filter: "brightness(0.6) saturate(1.1)",
          transform: "scale(1.05)",
        }}
      />

      <div className="absolute inset-0 backdrop-blur-sm" />

      <div className="absolute inset-0 pointer-events-none" />

<div
  className="absolute inset-0 bg-linear-to-b from-[#F4A261]/40 via-transparent to-[#264653]/50 mix-blend-overlay"
/>

      <div className="relative z-20 text-center text-white flex flex-col items-center justify-center space-y-6 max-w-3xl">
        <p
          className={`text-base md:text-lg uppercase tracking-[0.3em] text-white transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Welcome to
        </p>

       <h1
  className={`relative text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold leading-tight transition-all duration-1000 delay-100 ${
    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
  }`}
  style={{
    fontFamily: "'Playfair Display', serif",
    textShadow: "0 6px 24px rgba(0,0,0,0.45)",
  }}
>
  <span className="relative inline-block">
    StaySphere
    <span
      className={`absolute bottom-[-10px] w-0 h-[4px] bg-[#F4A261] rounded-full transition-all duration-700 ease-out ${
        isVisible ? "w-full left-0" : "w-0"
      }`}
    ></span>
  </span>
</h1>

        <p
          className={`text-lg md:text-xl text-white/90 font-light leading-relaxed transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{
            textShadow: "0 2px 12px rgba(0,0,0,0.6)",
            maxWidth: "620px",
          }}
        >
          Experience serenity, sophistication, and the warmth of nature all in
          one destination.
        </p>

        <Link
          to="/booking"
          className={`mt-6 inline-block px-12 py-4 rounded-full font-semibold text-lg shadow-md transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          } bg-[#2C5F2D] hover:bg-[#183d19] text-[#deefc5] hover:text-[#dff2c5] hover:shadow-lg hover:scale-105`}
        >
          Book Your Stay
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
