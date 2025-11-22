import React from "react";
import { motion } from "framer-motion"; // 👈 import motion

const HowItWorks = ({ processSteps }) => {
  return (
    <section
      id="how-it-works"
      className="py-16 bg-gradient-to-br from-cyan-50 via-white to-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Simple 4-step process to get your license approved quickly and efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: 1 }}
            >
              <div className="bg-white rounded-2xl p-6 border border-cyan-200 hover:border-cyan-400 shadow-sm hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                {/* Icon Section */}
                <div
                  className="w-16 h-16 mx-auto mb-4 flex items-center justify-center 
                             rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600 
                             shadow-lg group-hover:from-cyan-500 group-hover:to-cyan-700 transition-all duration-300"
                >
                  {React.cloneElement(step.icon, {
                    className: "text-2xl text-white",
                  })}
                </div>

                {/* Step Number */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="w-8 h-8 mx-auto -mt-8 mb-2 bg-cyan-500 text-white rounded-full flex items-center justify-center text-xs font-bold"
                >
                  {step.step}
                </motion.div>

                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
