import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../assets/Logo.png";

const Footer = () => {
  const [currentYear] = useState(new Date().getFullYear());
  const [isVisible, setIsVisible] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showCookiePolicy, setShowCookiePolicy] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const quickLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/ourServices", label: "OurServices" },
    { path: "/contact", label: "Contact" },
  ];

  const socialLinks = [
    {
      name: "YouTube",
      url: "https://www.youtube.com",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 576 512"
          className="w-5 h-5 sm:w-6 sm:h-6"
        >
          <path d="M549.655 124.083c-6.281-23.65-24.798-42.167-48.448-48.448C458.517 64 288 64 288 64s-170.517 0-213.207 11.635c-23.65 6.281-42.167 24.798-48.448 48.448C16.71 166.773 16.71 256 16.71 256s0 89.227 10.635 131.917c6.281 23.65 24.798 42.167 48.448 48.448C117.483 448 288 448 288 448s170.517 0 213.207-11.635c23.65-6.281 42.167-24.798 48.448-48.448C560.29 345.227 560.29 256 560.29 256s0-89.227-10.635-131.917zM232 336V176l142 80-142 80z" />
        </svg>
      ),
      color: "hover:text-red-600",
    },
    {
      name: "Twitter",
      url: "https://twitter.com",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 512 512"
          className="w-5 h-5 sm:w-6 sm:h-6"
        >
          <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558A296.76 296.76 0 010 408.07a219.54 219.54 0 00162.292-45.33A105.038 105.038 0 0184.69 313.3a132.04 132.04 0 0019.91 1.63 111.205 111.205 0 0027.5-3.584A105.02 105.02 0 0120.8 208.334v-1.326a105.68 105.68 0 0047.517 13.292 105.02 105.02 0 01-32.505-140.263 298.493 298.493 0 00216.65 109.897 118.35 118.35 0 01-2.63-24.016 105.02 105.02 0 01181.574-71.948A208.158 208.158 0 00462.93 97.2a104.63 104.63 0 01-46.135 57.568A208.567 208.567 0 00496 131.41a224.273 224.273 0 01-36.63 37.3z" />
        </svg>
      ),
      color: "hover:text-blue-500",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 320 512"
          className="w-5 h-5 sm:w-6 sm:h-6"
        >
          <path d="M279.14 288l14.22-92.66h-88.91V127.41c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0C141.09 0 89.09 54.42 89.09 153.3v42.04H0V288h89.09v224h107.77V288z" />
        </svg>
      ),
      color: "hover:text-blue-700",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 448 512"
          className="w-5 h-5 sm:w-6 sm:h-6"
        >
          <path d="M100.28 448H7.4V148.9h92.88zm-46.44-338C24.28 110 0 85.72 0 56.12A56.12 56.12 0 0153.84 0C83.44 0 107.72 24.28 107.72 53.88s-24.28 56.12-53.88 56.12zM447.9 448h-92.68V302.4c0-34.7-.7-79.27-48.27-79.27-48.27 0-55.67 37.73-55.67 76.67V448H158.6V148.9h88.98v40.8h1.3c12.4-23.5 42.7-48.3 87.88-48.3 94 0 111.34 61.9 111.34 142.3V448z" />
        </svg>
      ),
      color: "hover:text-blue-600",
    },
  ];


  const contactInfo = [
    {
      icon: "📧",
      text: "info@dostenterprises.com",
      link: "mailto:info@dostenterprises.com",
    },
  ];

  return (
    <>
      <motion.footer
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
        transition={{ duration: 0.6 }}
        className="relative text-gray-800 border-t border-gray-200 overflow-hidden"
        style={{
          backgroundImage:
            "url('https://t3.ftcdn.net/jpg/02/14/94/78/240_F_214947872_0buOruh9TiFyu9S3BT1sH6Bhvj6R2v0s.jpg'), linear-gradient(to right, #e0f7ff, #b3e5fc)",
          backgroundBlendMode: "overlay",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 opacity-[0.03] bg-gradient-to-r from-blue-400 to-cyan-400"></div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-4 sm:mb-6">
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center shadow-lg">
                  <img
                    src={Logo}
                    alt="DOST ENTERPRISES Logo"
                    className="w-9 h-9 object-contain"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/40x40?text=DE";
                    }}
                  />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    DOST ENTERPRISES
                  </h2>
                  <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mt-1"></div>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                We provide seamless digital licensing and management solutions
                that simplify processes, enhance efficiency, and empower users
                through innovation and trust.
              </p>

              {contactInfo.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.link}
                  whileHover={{ x: 4 }}
                  className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600"
                >
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </motion.a>
              ))}
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-gray-900">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 4 }}>
                    <Link
                      to={link.path}
                      className={`text-sm transition-all duration-300 ${location.pathname === link.path
                          ? "text-blue-600 font-medium"
                          : "text-gray-600 hover:text-blue-600"
                        }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 text-gray-900">
                Connect With Us
              </h3>
              <div className="flex space-x-5">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className={`text-gray-600 transition-colors duration-300 ${link.color}`}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <motion.div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm text-gray-500 space-y-3 sm:space-y-0">
            <div>© {currentYear} DOST ENTERPRISES. All rights reserved.</div>

            <div className="flex items-center space-x-6">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPrivacyPolicy(true);
                }}
                className="hover:text-blue-600 transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setShowCookiePolicy(true);
                }}
                className="hover:text-blue-600 transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </motion.div>
        </div>
      </motion.footer>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {showPrivacyPolicy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[999]"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow-lg max-w-lg w-11/12 p-6 relative"
            >
              <button
                onClick={() => setShowPrivacyPolicy(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
              >
                &times;
              </button>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Privacy Policy
              </h2>
              <div className="text-sm text-gray-600 space-y-3 max-h-60 overflow-y-auto">
                <p>
                  At DOST ENTERPRISES, we respect your privacy and are committed
                  to protecting your personal information.
                </p>
                <p>
                  We collect only necessary information to provide our services
                  effectively. Your details are never sold or shared with third
                  parties without consent.
                </p>
                <p>
                  For questions, contact us at{" "}
                  <a
                    href="mailto:info@dostenterprises.com"
                    className="text-blue-600 hover:underline ml-1"
                  >
                    info@dostenterprises.com
                  </a>
                  .
                </p>
              </div>
              <div className="mt-6 text-right">
                {/* <button
                  onClick={() => setShowPrivacyPolicy(false)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all"
                >
                  Close
                </button> */}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cookie Policy Modal */}
      <AnimatePresence>
        {showCookiePolicy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[999]"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow-lg max-w-lg w-11/12 p-6 relative"
            >
              <button
                onClick={() => setShowCookiePolicy(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
              >
                &times;
              </button>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Cookie Policy
              </h2>
              <div className="text-sm text-gray-600 space-y-3 max-h-60 overflow-y-auto">
                <p>
                  Our website uses cookies to improve your browsing experience.
                </p>
                <p>
                  You can choose to disable cookies through your browser
                  settings, but this may affect certain features of our website.
                </p>
                <p>
                  By continuing to use our website, you consent to our cookie
                  usage as described in this policy.
                </p>
              </div>
              <div className="mt-6 text-right">
                {/* <button
                  onClick={() => setShowCookiePolicy(false)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all"
                >
                  Close
                </button> */}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;