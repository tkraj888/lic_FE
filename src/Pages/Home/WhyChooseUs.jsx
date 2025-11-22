import React from "react";
import { motion } from "framer-motion"; // import motion

const WhyChooseUs = ({ benefits }) => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Why Choose Our Platform
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Experience the simplest way to manage all your license needs in one place
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.06,
                y: -6,
              }}
              className="relative group bg-gradient-to-br from-slate-50 to-cyan-50 rounded-2xl p-6 transition-all duration-500 border border-slate-200 hover:border-cyan-300 hover:shadow-xl overflow-hidden"
            >
              {/* Shine Sweep */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -translate-x-full group-hover:translate-x-full transition-all duration-700"></div>

              <div className="flex items-start gap-4 relative z-10">
                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:shadow-md transition duration-300">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-cyan-700 transition">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
