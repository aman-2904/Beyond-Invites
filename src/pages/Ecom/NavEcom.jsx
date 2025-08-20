import React, { useState } from "react";
import { FaSearch, FaGift, FaHeart, FaShoppingCart } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { Link } from "react-router-dom";

function NavEcom() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    { name: "Birthday Cards", path: "/birthday-cards" },
    { name: "Wedding Invitations", path: "/wedding-invitations" },
    { name: "Baby Shower Cards", path: "/baby-shower" },
    { name: "Thank You Cards", path: "/thank-you" },
    { name: "Festival Cards", path: "/festival-cards" },
    { name: "Grih-Pravesh", path: "/festival-cards" },
  ];

  return (
    <nav className="relative flex items-center justify-between px-4 py-3 border-b">
      {/* Left - Logo & Categories */}
      <div className="flex items-center gap-3">
    
        <span>
          <Link to="/">
            <img src="/logo.png" alt="logo" className="h-16 w-35" />
          </Link>
        </span>
       
   
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 text-gray-700 hover:text-black ml-4"
          >
            <MdMenu size={20} />
            <span className="text-sm font-medium ml-2">Categories</span>
          </button>

          {/* Dropdown */}
          {isDropdownOpen && (
            <div className="absolute left-0 mt-2 w-56 bg-white border rounded shadow-lg z-50">
              {categories.map((cat, index) => (
                <Link
                  key={index}
                  to={cat.path}
                  className="block px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Middle - Search Bar */}
      <div className="flex items-center border rounded-full overflow-hidden w-full max-w-xl mx-4">
        <input
          type="text"
          placeholder="Invite Cards"
          className="flex-grow px-4 py-2 outline-none text-sm"
        />
        <button className="bg-gradient-to-r from-[#dca751] to-[#c7944c] text-white px-4 py-3 hover:bg-orange-600 cursor-pointer">
          <FaSearch size={18} />
        </button>
      </div>

      {/* Right - Icons */}
      <div className="flex items-center gap-5 text-gray-700">
        <button className="cursor-pointer text-sm font-medium bg-gradient-to-r from-[#dca751] to-[#c7944c] text-white py-1 px-2 rounded-full">Sign in</button>
        <img
          src="https://flagcdn.com/w20/in.png"
          alt="India Flag"
          className="w-5 h-4"
        />
        <button> <FaHeart size={20} className="cursor-pointer text-red-500" /> </button>
        <FaGift size={20} className="cursor-pointer" />
        <button><FaShoppingCart size={20} className="cursor-pointer" /></button>
      </div>
    </nav>
  );
}

export default NavEcom;
