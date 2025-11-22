import React from "react";
import {
  FaUserGraduate,
  FaAward,
  FaServicestack,
  FaStar,
  FaUser,
  FaAccusoft,
  FaRocket,
} from "react-icons/fa";
import { Link } from "react-router-dom";

// Import background images
import expertGuidence from "../../assets/AboutImages/expertGuidence.png";
import qualityAssurance from "../../assets/AboutImages/qualityAssurance.png";
import fastAndReliable from "../../assets/AboutImages/fastAndReliable.webp";
import costEffective from "../../assets/AboutImages/costEffective.jpg";
import clientFocused from "../../assets/AboutImages/clientFocused.jpg";
import innovationDriven from "../../assets/AboutImages/innovationDriven.png";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Expert Guidance",
      desc: "Our team of seasoned professionals ensures smooth, compliant processes for every client.",
      icon: <FaUserGraduate />,
      bgImage: expertGuidence,
    },
    {
      title: "Quality Assurance",
      desc: "We never compromise on service excellence, ensuring every project meets regulatory standards.",
      icon: <FaAward />,
      bgImage: qualityAssurance,
    },
    {
      title: "Fast & Reliable",
      desc: "Swift turnaround times with accuracy — so your goals stay on track.",
      icon: <FaServicestack />,
      bgImage: fastAndReliable,
    },
    {
      title: "Cost-Effective",
      desc: "Value-driven services that exceed expectations without stretching your budget.",
      icon: <FaStar />,
      bgImage: costEffective,
    },
    {
      title: "Client Focused",
      desc: "We prioritize relationships — your trust defines our success.",
      icon: <FaUser />,
      bgImage: clientFocused,
    },
    {
      title: "Innovation-Driven",
      desc: "We continuously update our systems to deliver faster, smarter compliance solutions.",
      icon: <FaAccusoft />,
      bgImage: innovationDriven,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-emerald-50 via-sky-50 to-indigo-50 text-center">
      <div className="max-w-[95%] mx-auto px-12">
        
        <h2 className="pb-3 text-5xl sm:text-6xl font-bold bg-gradient-to-r from-sky-700 via-indigo-700 to-emerald-700 bg-clip-text text-transparent mb-8">
          Why Choose Us
        </h2>
        <p className="text-xl text-slate-600 max-w-5xl mx-auto mb-16 leading-relaxed">
          We combine innovation and integrity to provide solutions that are not only efficient but also ethical and impactful.
        </p>

        {/* Cards */}
        <div className="grid gap-16 sm:grid-cols-2 lg:grid-cols-3 relative">
          {features.map((item, i) => (
            <div 
              key={i} 
              className="group relative rounded-3xl overflow-hidden h-[420px] shadow-xl border border-slate-200 bg-white transition-all duration-500"
            >
              {/* Background Image */}
              <img
                src={item.bgImage}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:blur-sm group-hover:scale-105"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-700"></div>

              {/* Top Icon */}
              <div className="absolute top-4 left-4 z-30 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg text-3xl text-sky-700 transition-all group-hover:scale-110">
                {item.icon}
              </div>

              {/* Hover Text */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-all duration-700 px-6 z-20">
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-base text-gray-200 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <Link
          to="/contact"
          className="inline-flex items-center gap-3 px-10 py-5 mt-16 bg-gradient-to-r from-sky-600 to-emerald-600 text-white text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transition hover:-translate-y-1"
        >
          <FaRocket className="text-xl" />
          Start Your Journey
        </Link>
      </div>
    </section>
  );
};

export default WhyChooseUs;
