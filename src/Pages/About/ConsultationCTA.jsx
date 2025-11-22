import React from "react";
import { FaHeart, FaRocket } from "react-icons/fa";
import { Link } from "react-router-dom";

const ConsultationCTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-indigo-900 to-sky-900 relative text-center text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.1),_transparent_70%)]"></div>
      <div className="relative z-10 px-6 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-3 mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-sky-500 rounded-2xl flex items-center justify-center shadow-lg">
            <FaHeart className="text-white text-2xl" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Free Consultation Available
          </h2>
        </div>

        <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Let our experts guide you through every step of your licensing
          process. Receive personalized insights — absolutely free.
        </p>

        <Link
          to="/contact"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-sky-600 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition"
        >
          <FaRocket className="text-lg" />
          Get Your Free Consultation
        </Link>

        <p className="mt-4 text-slate-400 text-sm">
          No obligations • Expert guidance • Personalized strategy
        </p>
      </div>
    </section>
  );
};

export default ConsultationCTA;