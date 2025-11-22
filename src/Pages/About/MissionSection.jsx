import React from "react";
import { FaRocket, FaCheckCircle } from "react-icons/fa";
import mission from "../../Images/mission1.png";

const MissionSection = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between py-20 px-6 lg:px-16 bg-white relative">
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-tr from-emerald-200 to-sky-200 rounded-full blur-3xl opacity-40"></div>

      <div className="flex-1 space-y-6 relative z-10">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-sky-600 rounded-2xl flex items-center justify-center shadow-lg">
            <FaRocket className="text-white text-xl" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-sky-700 to-indigo-700 bg-clip-text text-transparent">
            Our Mission
          </h2>
        </div>

        <p className="text-lg leading-relaxed text-slate-600">
          We are dedicated to creating a fair, transparent, and sustainable
          ecosystem where efficiency meets reliability. Our focus is on
          empowering businesses and individuals through smart licensing and
          trusted compliance services.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {[
            "Customer-Centric Approach",
            "Sustainable Growth",
            "Transparent Operations",
            "Long-term Partnerships",
          ].map((text, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-white to-slate-50 rounded-xl border border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="bg-gradient-to-tr from-emerald-500 to-sky-500 p-2 rounded-md">
                <FaCheckCircle className="text-white text-sm" />
              </div>
              <span className="font-semibold text-slate-700">{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 mt-10 lg:mt-0 flex justify-center relative z-10">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400 to-sky-500 rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition"></div>
          <img
            src={mission}
            alt="Mission illustration"
            className="rounded-2xl shadow-2xl max-h-[500px] object-cover transform transition duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    </section>
  );
};

export default MissionSection;