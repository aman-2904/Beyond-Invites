import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube
} from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-center">

        {/* Logo and Social Icons */}
        <div className="space-y-6">
          <img src="/logo.png" alt="RBSH Studio Logo" className="w-40" />
          <div className="flex space-x-4">
            {/* Each icon now has a real link */}
            <a
              href="https://www.facebook.com/yourpage"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-white rounded-full hover:bg-blue-700  hover:text-white transition-colors duration-300 "
            >
              <FaFacebookF size={18} />
            </a>
            
            <a
              href="https://www.instagram.com/beyond_invite/?utm_source=ig_web_button_share_sheet&igsh=MWdnNnk1cHlmbG10bQ%3D%3D#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-white rounded-full hover:bg-gradient-to-tr from-yellow-400 via-pink-600 to-purple-600 hover:text-white transition-colors duration-300"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-white rounded-full hover:bg-blue-700 hover:text-white transition-colors duration-300"
            >
              <FaLinkedinIn size={18} />
            </a>
            <a
              href="https://www.youtube.com/yourchannel"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-white rounded-full hover:bg-red-500 hover:text-white transition-colors duration-300"
            >
              <FaYoutube size={18} />
            </a>
          </div>
        </div>

        {/* Find it Fast Section */}
        <div>
          <p className="text-lg font-semibold mb-4 hover:-translate-y-2 transform transition duration-300 ease-in-out">Find it Fast</p>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="transition-colors text-transparent bg-clip-text bg-gradient-to-r from-[#dca751] to-[#c7944c] hover:text-white">About Us</a></li>
            <li><a href="#" className="transition-colors text-transparent bg-clip-text bg-gradient-to-r from-[#dca751] to-[#c7944c] hover:text-white">Services</a></li>
            <li><a href="#" className="transition-colors text-transparent bg-clip-text bg-gradient-to-r from-[#dca751] to-[#c7944c] hover:text-white">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 text-gray-300">
          <p><a href='https://www.google.com/maps/place/RBSH+Studio+Private+Limited/@28.5898407,77.4323648,17z/data=!3m1!4b1!4m6!3m5!1s0x390cefad06d601e1:0x303b7a964c90ee8!8m2!3d28.589836!4d77.4349397!16s%2Fg%2F11x220jxdb?entry=ttu&g_ep=EgoyMDI1MDgwMy4wIKXMDSoASAFQAw%3D%3D'>T3-236, Golden-I, Techzone IV, Greater Noida West, UP - 201306</a></p>
          <p className='hover:-translate-y-2 transform transition duration-300 ease-in-out text-transparent bg-clip-text bg-gradient-to-r from-[#dca751] to-[#c7944c] hover:text-white'>info@rbshstudio.com</p>
          <p className='hover:-translate-y-2 transform transition duration-300 ease-in-out text-transparent bg-clip-text bg-gradient-to-r from-[#dca751] to-[#c7944c] hover:text-white'>+91 90512 51055</p>
        </div>
      </div>

      {/* Divider and bottom row */}
      <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2025 Copyright rbshstudio. All Rights Reserved.</p>
        <a
          href="https://rbshstudio.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white mt-2 md:mt-0 hover:underline"
        >
          Powered by rbsh
        </a>
      </div>
    </footer>
  );
}
