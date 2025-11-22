import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const UsersReview = ({
  testimonials = [],
  title = "What Our Clients Say",
  subtitle = "",
}) => {
  const defaultTestimonials = [
    {
      quote:
        "Got my driving license in just 7 days! The process was incredibly smooth and hassle-free. Highly recommended for anyone looking to get their driving license quickly.",
      rating: 5,
    },
    {
      quote:
        "Applied for my food license and received it within 10 days. The team guided me through every step and made sure all documents were perfect. Excellent service!",
      rating: 4,
    },
    {
      quote:
        "Professional license application was handled seamlessly. Their expertise in legal documentation saved me so much time and effort. Truly professional service!",
      rating: 3.5,
    },
  ];

  const testimonialsToUse =
    testimonials.length > 0 ? testimonials : defaultTestimonials;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <FaStar key={`full-${i}`} className="text-yellow-400 mx-0.5 text-xl" />
      );
    }

    // Half star
    if (hasHalfStar) {
      stars.push(
        <FaStarHalfAlt key="half" className="text-yellow-400 mx-0.5 text-xl" />
      );
    }

    // Empty stars - using gray-300 for better contrast
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <FaStar key={`empty-${i}`} className="text-gray-300 mx-0.5 text-xl" />
      );
    }

    return stars;
  };

  return (
    <section className="py-28 bg-white text-center">
      <div className="max-w-[95%] mx-auto px-12">
        {/* Title animation */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="pb-3 text-5xl sm:text-6xl font-bold bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600 bg-clip-text text-transparent mb-16"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-slate-600 max-w-5xl mx-auto mb-16 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}

        {/* Cards animation with Teal Ocean Color */}
        <div className="grid gap-16 sm:grid-cols-2 lg:grid-cols-3">
          {testimonialsToUse.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: i * 0.2,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateX: 360, // Full 360-degree vertical rotation
                transition: {
                  duration: 0.8,
                  ease: "easeInOut",
                },
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
              className="bg-gradient-to-br from-teal-500 to-cyan-600 border border-teal-400 rounded-3xl shadow-xl p-12 hover:shadow-2xl"
            >
              {/* Content */}
              <div className="flex flex-col items-center justify-center h-full">
                <div className="flex justify-center items-center mb-6">
                  <div className="flex">{renderStars(testimonial.rating)}</div>
                  <span className="ml-2 text-sm text-white font-medium">
                    ({testimonial.rating})
                  </span>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.3 + 0.2,
                    ease: "easeOut",
                  }}
                  viewport={{ once: true }}
                  className="text-xl text-white italic mb-8 leading-relaxed px-4"
                >
                  "{testimonial.quote}"
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UsersReview;