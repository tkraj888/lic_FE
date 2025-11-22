import React from "react";
import HeroSection from "../../Pages/About/HeroSection";
import MissionSection from "../../Pages/About/MissionSection.jsx";
import WhyChooseUs from "../../Pages/About/WhyChooseUs.jsx"
import UsersReview from "../../Pages/Home/UsersReview";
import StatsSection from "../../Pages/About/StatsSection.jsx";
import ConsultationCTA from "../../Pages/About/ConsultationCTA.jsx";

const About = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-800">
      <HeroSection />
      <MissionSection />
      <WhyChooseUs />
      <UsersReview />
      <StatsSection />
      <ConsultationCTA />
    </div>
  );
};

export default About;