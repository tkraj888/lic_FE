import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../Utils/api1";
import { AuthContext } from "../../Utils/AuthContext";
import UserRegisterPopup from "../../Components/UserRegisterPopup";
import { Link } from "react-router-dom";
import UsersReview from "../../Pages/Home/UsersReview";
import HeroSection from "../../Pages/Home/HeroSection";
import WhyChooseUs from "../../Pages/Home/WhyChooseUs";
import HowItWorks from "../../Pages/Home/HowItWorks";
import LicenseTypes from "../../Pages/Home/LicenseTypes";
import FAQs from "../../Pages/Home/FAQs";
import FinalCTA from "../../Pages/Home/FinalCTA";

// Local License Images
import DrivingLicenseImg from "../../assets/HomeImages/DrivingLicense.jpg";
import FoodLicenseImg from "../../assets/HomeImages/FoodLicense.jpg";
import GSTLicenseImg from "../../assets/HomeImages/GSTLicense.jpg";
import PermitLicenseImg from "../../assets/HomeImages/PermitLicense.jpg";
import ProfessionalLicenseImg from "../../assets/HomeImages/ProfessionalLicense.jpg";
import ShopLicenseImg from "../../assets/HomeImages/ShopLicense.jpg";
import TradeLicenseImg from "../../assets/HomeImages/TradeLicense.jpg";
import ImportExportImg from "../../assets/HomeImages/ImportExport.jpg";

import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaFileAlt,
  FaShieldAlt,
  FaCar,
  FaUtensils,
  FaBriefcase,
  FaStore,
  FaReceipt,
  FaUserTie,
  FaCertificate,
  FaSearch,
  FaPhoneAlt,
  FaQuestionCircle,
  FaStar,
  FaPlayCircle,
  FaHeadset,
  FaGlobe
} from "react-icons/fa";

const UserSection = () => {
  const [licenses, setLicenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);
  const [showRegisterPopup, setShowRegisterPopup] = useState(false);
  const [selectedLicense, setSelectedLicense] = useState(null);
  const [activeFAQ, setActiveFAQ] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchLicenses = async () => {
      try {
        const response = await api.get("/api/licenseList/getLicenseList");
        console.log("Response: ", response.data);

        if (response.status === 200) {
          setLicenses(response.data.data || []);
        } else {
          setError("Failed to fetch licenses.");
        }
      } catch (error) {
        console.error("API Error: ", error);
        if (error.code === "ERR_NETWORK") {
          setError(
            "Unable to connect to server. Please check if the backend is running."
          );
        } else if (error.response?.status === 401) {
          // Don't navigate to login automatically — maybe just skip the data
          setError("Please log in to view license details.");
        } else {
          setError("Failed to load licenses. Please try again later.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    //  Only fetch licenses if user is logged in
    if (user) {
      fetchLicenses();
    } else {
      setIsLoading(false); // prevent infinite loading when not logged in
    }
  }, [navigate, user]);

  const handleApply = (licenseName, validTill, images, description) => {
    console.log("Selected License: ", licenseName);

    if (user) {
      navigate("/licensedetail", {
        state: {
          licenseName: licenseName,
          validTill: validTill,
          images: images,
          description: description,
        },
      });
    } else {
      setSelectedLicense(licenseName);
      setShowRegisterPopup(true);
    }
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  // Scroll to section function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  const licenseTypes = [
    {
      icon: <FaCar className="text-3xl text-cyan-600" />,
      title: "Driving License",
      description: "Learner, Permanent, Renewal - Get your driving license hassle-free",
      bg: DrivingLicenseImg,
    },
    {
      icon: <FaUtensils className="text-3xl text-cyan-600" />,
      title: "Food License",
      description: "FSSAI Registration, State & Central licenses for food businesses",
      bg: FoodLicenseImg,
    },
    {
      icon: <FaBriefcase className="text-3xl text-cyan-600" />,
      title: "Trade License",
      description: "Business registration and trade licenses for all enterprises",
      bg: TradeLicenseImg,
    },
    {
      icon: <FaStore className="text-3xl text-cyan-600" />,
      title: "Shop License",
      description: "Shops & Establishment registration and compliance",
      bg: ShopLicenseImg,
    },
    {
      icon: <FaReceipt className="text-3xl text-cyan-600" />,
      title: "GST Registration",
      description: "GST registration and tax compliance for businesses",
      bg: GSTLicenseImg,
    },
    {
      icon: <FaUserTie className="text-3xl text-cyan-600" />,
      title: "Professional License",
      description: "Occupational licenses for professionals and service providers",
      bg: ProfessionalLicenseImg,
    },
    {
      icon: <FaCertificate className="text-3xl text-cyan-600" />,
      title: "Special Permits",
      description: "Event permits, environmental clearances, sector-specific licenses",
      bg: PermitLicenseImg,
    },
    {
      icon: <FaGlobe className="text-3xl text-cyan-600" />,
      title: "Import & Export License",
      description: "Get IEC registration and ensure global trade compliance",
      bg: ImportExportImg, // You can add a separate image later; using trade image for now
    },
  ];

  const benefits = [
    {
      icon: <FaSearch className="text-2xl text-cyan-500" />,
      title: "All Licenses, One Place",
      description:
        "Food, Driving, Trade, Permits — manage everything in one portal",
    },
    {
      icon: <FaFileAlt className="text-2xl text-cyan-500" />,
      title: "Step-by-step Guidance",
      description: "We guide you at every step: forms, documents, submission",
    },
    {
      icon: <FaClock className="text-2xl text-cyan-500" />,
      title: "Real-time Tracking",
      description: "See the status of your application live with updates",
    },
    {
      icon: <FaShieldAlt className="text-2xl text-cyan-500" />,
      title: "Avoid Rejections & Delays",
      description: "Our experts check your documents before submission",
    },
    {
      icon: <FaCheckCircle className="text-2xl text-cyan-500" />,
      title: "Legal Compliance Support",
      description: "Stay on the right side of regulations and avoid fines",
    },
    {
      icon: <FaHeadset className="text-2xl text-cyan-500" />,
      title: "Dedicated Support",
      description: "Get real-time assistance from our support team whenever you need help",
    },
  ];


  const processSteps = [
    {
      icon: <FaCar />, // Step 1: Driving license type
      step: "01",
      title: "Choose License Type",
      description: "Select the license you need (food, driving, trade, etc.)",
    },
    {
      icon: <FaUtensils />, // Step 2: Food license / document submission
      step: "02",
      title: "Submit Documents",
      description:
        "Upload or fill required documents; we check for completeness",
    },
    {
      icon: <FaBriefcase />, // Step 3: Professional / Trade license tracking
      step: "03",
      title: "Track & Approve",
      description: "Monitor status updates; we follow up with authorities",
    },
    {
      icon: <FaStore />, // Step 4: Shop / license received
      step: "04",
      title: "Receive Your License",
      description: "Download digital copy or get physical license delivered",
    },
  ];

  const faqs = [
    {
      question: "What documents are required for a food license?",
      answer:
        "Typically you need identity proof, address proof, photos, and business details. We provide a complete checklist based on your specific requirements.",
    },
    {
      question: "How long does a driving license renewal take?",
      answer:
        "Usually 3-7 working days for online renewal. We expedite the process and keep you updated at every stage.",
    },
    {
      question: "Can I apply for multiple licenses together?",
      answer:
        "Yes! We offer bundled services for multiple license applications with special discounts for combined applications.",
    },
    {
      question: "What if my application is rejected?",
      answer:
        "We provide free re-application support and help you understand the reasons for rejection to correct them.",
    },
    {
      question: "Do you assist with renewals too?",
      answer:
        "Absolutely! We handle all types of renewals and send timely reminders so you never miss a deadline.",
    },
  ];

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-cyan-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-cyan-50">
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg max-w-md mx-4">
          <div className="text-6xl mb-4 text-red-400">⚠️</div>
          <h3 className="text-2xl font-bold text-slate-800 mb-4">
            Connection Error
          </h3>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl font-semibold transition duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50">
      {/* Hero Section */}
      <HeroSection scrollToSection={scrollToSection} />

      {/* Why Choose Us Section */}
      <WhyChooseUs benefits={benefits} />

      {/* How It Works Section */}
      <HowItWorks processSteps={processSteps} />

      {/* License Types Section */}
      <LicenseTypes licenseTypes={licenseTypes} />

      {/* Testimonials Section - Using UsersReview Component */}
      <UsersReview />

      {/* FAQs Section */}
      <FAQs faqs={faqs} />

      {/* Final CTA Section */}
      <FinalCTA scrollToSection={scrollToSection} />
    </div>
  );
};

export default UserSection;