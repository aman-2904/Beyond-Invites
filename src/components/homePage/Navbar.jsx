import{Menu,X} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";



const Navbar = () => {
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const toggleNavbar = () => {
        setMobileDrawerOpen(!mobileDrawerOpen);
    };


const navItems = [
  { label: "About Us", href: "/about" },
  { label: "Your Invites", href: "/invites" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { 
    label: "E Com", 
    href: "/ecom" 
  },
];


  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-yellow-400 border-neutral-700/80">
        <div className='container px-4 mx-auto relative text-sm'>
            <div className='flex justify-between'>
                <div className='flex items-center flex-shrink-0'>
                    <img src="/logo.png" alt="logo" className="h-16 w-35"/>
                    
                </div>
                <ul className="hidden lg:flex ml-14 space-x-12 py-2 px-3 mt-4">
                    {navItems.map((item, index) =>(
                        <li key={index} className="text-black text-lg font-['Noto_Serif_Display']">
                            <a href={item.href} className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-lime-600 hover:to-green-700 bg-gradient-to-r from-[#dca751] to-[#c7944c] py-1 px-3 rounded-full text-white">{item.label}</a>
                        </li>
                    ))}
                </ul>
                <div className="hidden lg:flex justify-center space-x-12 items-center text-white">
                    <Link 
                    to="/contact" 
                    className="hover:-translate-y-2 transform transition duration-300 ease-in-out bg-linear-to-r from-[#dca751] to-[#c7944c] py-2 px-3 rounded-md hover:rotate-3">
                        Contact Us
                    </Link>


                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button onClick={toggleNavbar}>
                        {mobileDrawerOpen ? <X /> : <Menu />}
                    </button>
                </div>
                
            </div>
            {mobileDrawerOpen &&(
                <div className="fixed right-0 z-20 bg-white w-full p-12 flex flex-col justify-center items-center lg:hidden">
                    <ul>
                        {navItems.map((item, index)=>(
                            <li key={index} className="py-4">
                                <a href={item.href} className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-lime-600 hover:to-green-700" >{item.label}</a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex space-x-6">
                        <a href="#" className="py-2 px-3 rounded-md bg-linear-to-r from-[#dca751] to-[#c7944c] text-white">
                            Contact Us
                        </a>
                    </div>
                </div>
            )}
        </div>
    </nav>
  )
}

export default Navbar