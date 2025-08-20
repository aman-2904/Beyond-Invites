import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, Leaf, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-200 min-h-screen py-16 px-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
          Crafting Invitations <span className="text-[#c7944c]">That Tell Your Story</span>
        </h1>
        <p className="text-gray-600 text-lg">
          We design elegant and creative invitations for weddings, birthdays, corporate events, and more.
          Each card is made with love, passion, and creativity.
        </p>
      </motion.div>

      {/* Our Story Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-24">
        <motion.img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2940&auto=format&fit=crop" // replace with your image
          alt="Our Story"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="rounded-2xl shadow-lg"
        />
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-700 leading-relaxed">
            We started with a simple vision: to make events unforgettable with unique and personalized
            invitation cards. Over the years, we’ve created designs that blend tradition with modern
            elegance, and helped thousands of clients celebrate their special moments in style.
          </p>
        </motion.div>
      </div>

      {/* What We Offer Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">What We Offer</h2>
        <p className="text-gray-600">
          From traditional wedding invites to modern digital designs, we’ve got you covered.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto mb-24">
        {[
          { icon: <Sparkles size={40} />, title: "Wedding Invites" },
          { icon: <Heart size={40} />, title: "Birthday & Anniversary" },
          { icon: <Zap size={40} />, title: "Corporate Events" },
          { icon: <Leaf size={40} />, title: "Eco-Friendly E-Invites" },
          
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1, rotate: 2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white shadow-xl rounded-2xl p-8 flex flex-col items-center text-center cursor-pointer hover:shadow-2xl transition-all duration-300"
          >
            <div className="text-yellow-600 mb-4">{item.icon}</div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
          </motion.div>
        ))}
      </div>

      {/* Why Choose Us Section */}
      <div className="bg-gradient-to-r from-[#dca751] to-[#c7944c] text-white py-16 px-6 rounded-2xl shadow-xl max-w-6xl mx-auto mb-24">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Why Choose Us?
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            "Custom Designs",
            "Fast Delivery",
            "Eco-Friendly Options",
            "Trusted by 1000+ Clients",
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="p-6 bg-white/20 backdrop-blur-lg rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <p className="font-semibold text-lg">{item}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold mb-6">Let’s Design Your Perfect Invite</h2>
        <p className="text-gray-600 mb-8">
          Choose from our collection or get a personalized design crafted just for you.
        </p>
        <a
          href="/ecom"
          className="px-8 py-4 bg-gradient-to-r from-[#dca751] to-[#c7944c] text-white font-semibold rounded-lg shadow-lg hover:scale-110 transition-transform duration-300"
        >
          Explore Our Cards
        </a>
      </motion.div>
    </div>
  );
};

export default About;
