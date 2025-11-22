import React from "react";
import { motion } from "framer-motion";

const LicenseTypes = ({ licenseTypes }) => {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            License Types We Support
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive license services for all your personal and business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {licenseTypes.map((license, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-xl overflow-hidden h-[420px] shadow-lg border border-slate-200"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              viewport={{ once: true }}
            >

              <div className="relative h-full overflow-hidden">
                {/* Background Image */}
                <img
                  src={license.bg}
                  alt={license.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:blur-sm group-hover:scale-105"
                />

                {/* Dark overlay only on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

                {/* Icon */}
                <div className="absolute top-3 left-3 bg-white/90 p-2 rounded-lg shadow-md z-20 text-cyan-600 text-3xl">
                  {license.icon}
                </div>

                {/* Hover Text */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-all duration-700 px-4 z-10">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {license.title}
                  </h3>
                  <p className="text-sm text-gray-200">
                    {license.description}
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

export default LicenseTypes;