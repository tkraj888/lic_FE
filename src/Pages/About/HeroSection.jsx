import React from "react";
import herosection from "../../assets/imageAbout.jpg"; //  Local background image

const HeroSection = () => {
  return (
    <section className="relative w-full h-[500px] overflow-hidden flex items-center justify-center">
      {/* === Background Image === */}
      <img
        src={herosection}
        alt="About background"
        className="absolute inset-0 w-full h-full object-cover transform scale-105 brightness-[0.75] blur-[1px]"
      />

      {/* === Overlay === */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/55 via-sky-900/50 to-indigo-900/50"></div>

      {/* === Content === */}
      <div className="relative z-10 px-8 sm:px-16 lg:px-24 text-center">
        {/* Title */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-4 animate-fade-in drop-shadow-[0_3px_8px_rgba(0,0,0,0.6)]"
          style={{ color: "#0096B3" }}
        >
          About Our Journey
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-100 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-[0_3px_8px_rgba(0,0,0,0.7)] animate-fade-in-delayed">
          We simplify compliance and licensing with technology, trust, and
          transparency — helping people and businesses thrive effortlessly.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;