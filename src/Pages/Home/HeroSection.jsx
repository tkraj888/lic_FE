import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaPlayCircle } from "react-icons/fa";
import bgVideo from "../../assets/HomeImages/BackgroundVideo.mp4";

const HeroSection = ({ scrollToSection }) => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50/70 via-white/60 to-slate-100/70 backdrop-blur-sm"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center py-20 lg:py-32">
        {/* Heading */}
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-6 leading-tight"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          Smart Licensing Made Simple
          <span className="block text-cyan-600 mt-2">
          Food, Driving, Business & More
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-lg sm:text-xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          We simplify the process of applying, tracking, and receiving essential licenses — no more confusion, delays, or paperwork headaches.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.1 }}
        >
          <button
            onClick={() => scrollToSection("services")}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3"
          >
            Apply Now <FaArrowRight className="text-sm" />
          </button>

          <button
            onClick={() => scrollToSection("how-it-works")}
            className="border-2 border-cyan-600 text-cyan-600 hover:bg-cyan-600 hover:text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
          >
            <FaPlayCircle className="text-sm" />
            How It Works
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;