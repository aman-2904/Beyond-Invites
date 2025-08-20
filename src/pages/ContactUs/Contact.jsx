import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center py-12 px-4">
      <div className="max-w-6xl w-full bg-white shadow-xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        {/* Left Section - Contact Info */}
        <div className="bg-gradient-to-br from-[#dca751] to-[#c7944c] text-white p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
          <p className="mb-8 text-white/90">
            Feel free to reach out to us through any of the following ways.
          </p>

          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <MapPin size={28} />
              <span>T3-236, Golden-I, Techzone IV, Greater Noida West, UP-201306</span>
            </div>
            <div className="flex items-center space-x-4">
              <Phone size={28} />
              <span>+91 90512 51055</span>
            </div>
            <div className="flex items-center space-x-4">
              <Mail size={28} />
              <span>info@rbshstudio.com</span>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">Send us a Message</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">Name</label>
              <input 
                type="text" 
                placeholder="Enter your name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Email</label>
              <input 
                type="email" 
                placeholder="Enter your email"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea 
                rows="4" 
                placeholder="Type your message..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#dca751] to-[#c7944c] text-white font-semibold rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
