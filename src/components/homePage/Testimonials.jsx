// src/pages/Testimonials.jsx
import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Wedding Client",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    feedback:
      "The invitation design was absolutely stunning! Everyone loved it. The animations and details made it truly memorable.",
  },
  {
    id: 2,
    name: "Neha Verma",
    role: "Birthday Celebration",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    feedback:
      "Beautifully crafted invitations with amazing attention to detail. The process was smooth and exceeded expectations.",
  },
  {
    id: 3,
    name: "Rohan Gupta",
    role: "Corporate Event",
    image: "https://randomuser.me/api/portraits/men/65.jpg",
    feedback:
      "Professional, elegant, and delivered on time. Our clients were impressed with the classy designs and creative touch.",
  },
  {
    id: 4,
    name: "Simran Kaur",
    role: "Engagement Ceremony",
    image: "https://randomuser.me/api/portraits/women/66.jpg",
    feedback:
      "The invites added so much elegance to our special day. The golden touch in the design was breathtaking!",
  },
  {
    id: 5,
    name: "Kabir Mehta",
    role: "Anniversary Party",
    image: "https://randomuser.me/api/portraits/men/77.jpg",
    feedback:
      "Incredible creativity! The invitations truly captured the essence of our celebration.",
  },
  {
    id: 6,
    name: "Priya Singh",
    role: "Baby Shower",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    feedback:
      "So heartwarming and beautifully designed. Everyone at the event praised the invitations!",
  },
  {
    id: 7,
    name: "Aditya Patel",
    role: "Concert Organizer",
    image: "https://randomuser.me/api/portraits/men/23.jpg",
    feedback:
      "Unique, vibrant, and classy! The cards set the perfect vibe for our event.",
  },
  {
    id: 8,
    name: "Ishita Malhotra",
    role: "Housewarming",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    feedback:
      "The designs made the invites feel so personal and elegant. Absolutely loved them!",
  },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.25 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      type: "spring",
      stiffness: 120,
    },
  },
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-yellow-50 via-white to-yellow-100">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center mb-20 text-gray-800"
        >
          What Our <span className="text-yellow-600">Clients Say ✨</span>
        </motion.h2>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              variants={cardVariants}
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative bg-white p-8 rounded-3xl shadow-xl border border-[#dca751] 
                         hover:shadow-2xl transition"
            >
              {/* Decorative Glow */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-yellow-200/40 to-yellow-100/20 blur-2xl opacity-0 hover:opacity-100 transition duration-500"></div>

              {/* Avatar */}
              <motion.img
                src={t.image}
                alt={t.name}
                whileHover={{ rotate: -5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-24 h-24 rounded-full mx-auto border-4 border-[#dca751] shadow-lg"
              />

              {/* Feedback */}
              <p className="mt-6 text-gray-600 text-center italic leading-relaxed">
                "{t.feedback}"
              </p>

              {/* Name & Role */}
              <div className="mt-6 text-center">
                <h3 className="text-xl font-semibold text-gray-800">
                  {t.name}
                </h3>
                <p className="text-sm text-yellow-600">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
