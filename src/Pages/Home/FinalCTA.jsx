import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const FinalCTA = ({ scrollToSection }) => {
  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-pink-50 to-red-50">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Heading Section */}
        <motion.h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Ready to Get Your License?
        </motion.h2>

        <motion.p
          className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Join thousands of satisfied customers who have simplified their
          licensing process with us.
          <span className="block font-semibold text-slate-800 mt-2">
            Get a <span className="text-cyan-600">Free Consultation</span> for
            first-time users!
          </span>
        </motion.p>

        {/* Buttons Section */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <button
            onClick={() => scrollToSection("services")}
            className="bg-cyan-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-3"
          >
            Get Started Today <FaArrowRight className="text-sm" />
          </button>

          <Link
            to="/contact"
            className="border-2 border-cyan-600 text-cyan-600 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-cyan-600 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
          >
            <FaPhoneAlt className="text-sm" />
            Free Consultation
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
